# Authentication and access

## Goal

Preserve the existing Google/JWT login and onboarding flow while enforcing trust at server entrypoints.

## Technology and flow

NextAuth **v4** with Google OAuth and HttpOnly JWT session cookies. Do not mix Auth.js v5 APIs into this project.

`LoginModal` opens `/auth/signin` in a popup; it starts Google login. `/api/auth/callback/google` completes OAuth. `/auth/callback` notifies the opener with a same-origin message and closes. `SessionUserSync` refreshes the session and synchronizes `useUserStore`. `AuthRuntime` hosts login/onboarding UI under Suspense.

The callback owns one explicit `getSession()` request and waits for it to finish before notifying the opener and closing. It reuses that request across development effect reconnections. On this route, `SessionProvider` starts with `session={null}` so it does not start a competing initial request that closing would abort. Other routes retain normal session loading. The notification only requests a session refresh; it does not authenticate the opener. Opening the callback without an opener reloads home so its provider initializes normally.

In the opener, `SessionUserSync` translates the same-origin callback notification into a local `nextauth.message` storage event for the installed v4 `SessionProvider`, then closes the login modal. The provider fetches the signed session itself. This compatibility path is needed because v4 `update()` skips guest sessions, and popup storage broadcasts with identical second-resolution timestamps can be dropped. No identity is accepted from either event. [Story login tests](../../tests/e2e/story.spec.ts) also run with native cross-window storage events suppressed.

User-store auth states are `idle`, `unauthenticated`, `registration-required`, `authenticated`; these differ from NextAuth's session status. A Google session can exist before app registration is complete. New Google users complete the onboarding form through a Server Action. Profile edits also use a Server Action. Both flows call `useSession().update()` to refresh profile data from the backend.

## Route policy

| Surface | Current guest behavior |
|---|---|
| Home, about, weekly question, search screen | public |
| Search execution | UI requests login; BFF calls `requireGoogleSession()` and returns 401 without a Google session |
| `/story/[id]` | public story/question/short answer; the server requests expansion text only for a registered reader |
| Story previous/next controls | open login for guests; disabled while auth is pending; existing onboarding for incomplete registration; links for registered users |
| `/story/featured/[id]` | removed; 404 without redirect |
| `/profile` | proxy redirects to home with auth-profile alert |
| General contact | public |
| Contact with category=story_question | proxy redirects guest to general contact with auth-contact alert |

Content pages do not implement auth redirects. [`proxy.ts`](../../proxy.ts) checks the signed token's identity version for matched pages; it does not require completed registration. It does not match the search API, whose handler authenticates separately.

The shared header and footer open the profile with a fresh document request so the proxy checks the session at the time the link is activated.

Home examples and the weekly story use the ordinary story page and its expansion display rules. Previous/next controls and locked expansions open the existing login modal without navigating; incomplete registration uses existing onboarding. Expansion access waits for resolved auth status. After login/onboarding, a second click follows a neighbor link or opens the expansion. This UI rule does not restrict direct story URLs. The Core API sends expansion text only for a verified registered reader. Public story responses and home previews send `hasExpansion` so the page can display a locked panel when an expansion exists.

[`session.ts`](../../lib/server/session.ts) defines the server checks. Search BFF, registration and story-question contact require a Google session. Profile updates additionally require an app user id and completed registration. General contact stays public. The onboarding modal handles `registration-required` users; it does not replace these server checks.

## Identity and session trust

Identity originates in the verified Google provider account. Browser input to `useSession().update()` only requests a refresh and cannot replace JWT identity/profile fields. At sign-in and every subsequent session read, [`lookupSessionUser`](../../lib/server/session-user.ts) validates the uncached backend profile and its Google ID. A genuinely new Google user without an app profile requires onboarding. A previously registered token whose profile was deleted or replaced is revoked instead of being promoted to another account.

Registration input and its returned user must match the session's Google id and email. Profile mutations target the session's app user id; their schema omits id, Google id and email from mutable fields. Their returned user must match all three identity fields before it is passed to client state.

The [callbacks](../../app/api/auth/[...nextauth]/auth-options.ts) and proxy enforce [`AUTH_IDENTITY_VERSION`](../../lib/auth-identity.ts), currently 1. Older cookies require a fresh sign-in. The sitemap lists story IDs through the private Core API without a browser session. [Session tests](../../tests/unit/auth-session.test.ts) and [boundary tests](../../tests/unit/auth-boundaries.test.ts) cover these trust rules; the [quality foundation record](../planning/done/project-quality-foundation.md) records execution evidence.

## Failure behavior

Only a genuine upstream 404 means a new/unregistered user. Network errors, invalid upstream data and server failures must not silently turn an existing account into a new one. Never log tokens, cookies, Google secrets or profile payloads. Check session readiness before auth-dependent client interactions.

Sign-in lookup failures log the error type and, for `BackendError`, the HTTP status. Upstream messages and response bodies are excluded from this log.

The test suite uses sessions signed with a dedicated local secret. There is no application login-bypass route. Real Google OAuth and popup/provider interaction still require a manual staging check.

## Account lifecycle

Each JWT session read revalidates the profile through an uncached Core API lookup. A registered token whose profile is missing or whose immutable user ID differs is rejected, including after the same Google identity registers again. Lookup failures fail closed. Client `session.update()` data never supplies identity or access flags. Existing signed page-proxy checks are only navigation hints; protected Server Actions and server reads use NextAuth's verified session.

Profile deletion derives the user ID solely from the server session and requires explicit confirmation. After the Core API confirms the confirmed profile-deletion result, the client clears its user store and signs out. Existing sessions cannot obtain account access on subsequent server requests. Information already loaded in a browser cannot be remotely erased. Fresh Google login remains available for deliberate re-registration.

Google login and onboarding display a short privacy notice identifying the private operator and privacy contact. Marketing is accepted through the explicit registration button, covering email and SMS. One preference subsequently disables email and SMS marketing together without deleting the account. No authentication provider or password changes are introduced.

The browser session and user store contain only the unified `marketingConsent` preference.

# Core API expectations

## Goal

Record the upstream endpoints consumed by this frontend and the executable shape owners. The frontend owns these expectations. On 2026-11-03, endpoint paths and validators were also compared with the local sibling `life-questions-server/src/modules/` source. Its source is not proof of what has been deployed. Seven public-content GET endpoints were checked against the configured service and passed frontend schema validation; no live mutation or Google OAuth flow was performed.

## Envelope and access

The server sends `x-api-secret` to `BACKEND_API_URL`. Expected responses are `{ success: true, data: T }` or `{ success: false, error: string }`; HTTP status also indicates failure. [`serverClient`](../../lib/server/client.ts) unwraps the envelope. Read/user functions validate returned data; contact assumes no particular success data shape. Search BFF uses the same envelope, while Server Actions use Next.js remote procedure calls (RPC).

## Implemented endpoint usage

| Method/path | Purpose | Expected data owner |
|---|---|---|
| GET /api/reference/masechtot | reference list with pages | masechetWithPagesSchema[] |
| GET /api/reference/shu-sections | sections with simanim | shuSectionWithSimanimSchema[] |
| GET /api/reference/topics | topic list | topicSchema[] |
| GET /api/reference/books | books, orderIndex, nullable coverUrl | bookSchema[] |
| GET /api/stories/featured | full example stories, not ids | storySchema[] |
| GET /api/stories/weekly | full weekly story or null | storySchema.nullable() |
| GET /api/stories/:id | story with previous/next | storyWithNeighborsSchema |
| POST /api/stories/search | browser search with a continuation cursor | cursorSearchBodySchema -> cursorStoryCardsSchema |
| GET /api/stories/sitemap | internal paginated story ID listing | sitemapPageSchema |
| GET /api/users/google/:googleId | lookup by verified Google identity | userDataSchema; 404 means not registered |
| POST /api/users | registration | registerUserSchema -> userDataSchema |
| PATCH /api/users/profile/:id | current user edit | updateUserSchema -> userDataSchema |
| PATCH /api/users/preferences/:id | one marketing choice for email and SMS together | marketingPreferencesSchema -> userDataSchema |
| DELETE /api/users/:id | confirmed current-account deletion | deleteAccountSchema -> deletionResultSchema |
| POST /api/contact | validated contact submission | contactSchema; no richer response shape assumed |
| GET /api/recommendations | approbation images | list of name/url objects |

The exact schemas live in [story.ts](../../lib/schemas/story.ts), [reference.ts](../../lib/schemas/reference.ts), [search.ts](../../lib/schemas/search.ts) and [user.ts](../../lib/schemas/user.ts). [`recommendations.ts`](../../lib/server/recommendations.ts) owns its small response schema. Server callers live in [app-data.ts](../../lib/server/app-data.ts), [stories.ts](../../lib/server/stories.ts), [session-user.ts](../../lib/server/session-user.ts), [user.ts](../../lib/server/user.ts) and [contact.ts](../../lib/server/contact.ts). Keep fixtures consistent with these sources. Do not duplicate long JSON examples that can silently drift.

## Public frontend interfaces

- [`POST /api/stories/search`](../../app/api/stories/search/route.ts) requires a Google session, then delegates through `runRoute` to the server search function. Invalid JSON is passed as null to input validation and returns 400 for an authenticated caller.
- `/api/auth/[...nextauth]` is NextAuth's v4 handler.
- Profile, onboarding and contact use exported Server Actions from `lib/server/actions.ts`; REST `/api/user/*` and `/api/contact` handlers do not exist in this frontend.
- Reference/featured/weekly/story reads are server-side. The root bundle supplies home selections; every story page fetches by id, including examples and the weekly story. Story metadata uses the public view. The server passes `x-story-reader-id` from a verified registered session for the detailed view. Public responses carry `hasExpansion` with null expansion text.

## Validation limits

Daf and seif values must be positive integers. A seif requires a siman. A new search requires a valid query or at least one filter entry. The BFF rejects empty searches with 400 and the Core API rejects them with 422. A continuation sends only `{ cursor }`. Search pages contain up to ten cards. The sitemap reads numbered pages from its own endpoint with a default limit of 50. The BFF derives `x-search-account` from the verified session. A 410 on continuation leaves loaded cards visible and allows a manual restart. The Core API also validates UUID filter IDs. Registration and profile use the form constraints described in the domain model. [Domain model](07-domain-model.md)

The 2026-11-25 local account-lifecycle change replaces mandatory consent on profile edits. Registration still requires `marketingConsent: true`; profile PATCH excludes all marketing fields, and the preferences endpoint requires a single `marketingConsent` boolean and sets both channels together, rejecting channel-specific inputs. Deletion requires `{ confirm: true }` and returns `{ deleted: true, marketingConsent: false }` only after the user row is deleted successfully. All Core API routes still require the API secret; the BFF derives target IDs from the session. Swagger and isolated HTTP tests are updated in the sibling backend.

No database migration is required for the current implementation: registration, opt-out and deletion use only the existing users table and marketingConsent column. Proposed history/suppression tables and their runtime dependencies have been removed and moved to the backlog at the user’s request. Deploy the compatible backend before relying on these mutations in the live frontend. No campaign provider is connected; current recipients must be selected from active user rows with marketingConsent: true. Provider synchronization, durable unsubscribe records and old export/queue handling must be resolved before campaigns are enabled.

## Compatibility

Change input/output schemas with callers and tests in the same change. Do not assume a successful mock test proves a live backend deployment conforms; verify the integration separately in staging. Rate limits, webhooks, admin interfaces and backend implementation details not present here remain unverified/deferred work.

The client UserData, mutation responses, stores and NextAuth session expose only `marketingConsent`. There are no separate channel preference columns in the backend. Separate consent history and suppression records are deferred to the backlog.

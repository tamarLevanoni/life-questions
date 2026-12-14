# Domain model

## Goal

Describe the app's domain and locate the executable contracts without duplicating every field definition.

## Content

A story contains a scenario (`storyBody`), legal question, short answer and optional expansion. It belongs to a book/topic and can carry Shas and Shulchan Aruch references, source text, image/video URLs and indexed/AI concepts.

- `StoryCard`: partial search result; it is not a full story.
- `Story`: full content used for examples/weekly stories.
- `StoryWithNeighbors`: full story plus nullable previous/next references.
- Browser search results carry `stories`, `total`, `pageSize`, `nextCursor` and `searchMeta`. Preserve backend order. The sitemap reads numbered pages of story IDs from a separate endpoint.

The exact fields/nullable values are owned by [`lib/schemas/story.ts`](../../lib/schemas/story.ts). Do not assume search cards contain `storyBody` or expansion.

## Reference data

[`lib/schemas/reference.ts`](../../lib/schemas/reference.ts) owns books, topics, masechtot/pages and Shulchan Aruch sections/simanim. Books expose `orderIndex` and nullable `coverUrl`; no static frontend cover map is needed. Topics reference a book. Shas refs identify a page and contain the expanded page/masechet data. Shulchan Aruch refs contain a siman and seif.

[`AppDataBundle`](../../lib/types.ts) combines reference lists, full featured stories and nullable weekly story. The bundle is fetched server-side and passed to the browser with expansion availability and null expansion content.

The weekly story from the Core API and `/weekly-question` are separate surfaces. The former opens through `/story/[id]`, like home examples and search results. The latter embeds a Google Form configured in [`weekly-question.ts`](../../lib/config/weekly-question.ts); it has no app-managed answer submission or grading flow.

## Search

[`lib/schemas/search.ts`](../../lib/schemas/search.ts) defines search requests. A new search requires free text or at least one filter (book, topic, Shas or Shulchan Aruch reference, or concept). A continuation sends only its cursor. UI-only row ids live in `UiSearchFilters`, not the API body. The schema accepts `concepts`, but the current search UI does not expose that filter. Browser code builds parameters and manages requests; the backend ranks and interprets matches.

## Users and contact

[`lib/schemas/user.ts`](../../lib/schemas/user.ts) owns profile, registration, marketing preferences and deletion validation. Registration requires the ordinary name/phone/occupation fields and literal `marketingConsent: true`. The form has no consent checkbox: the named “הרשמה וקבלת עדכונים” button sits beside a visible notice covering email and SMS marketing, terms and privacy links. The server stores the explicitly accepted marketingConsent value on the existing user row.

`marketingConsent` is the only marketing preference across the User model, API and client. One choice applies to email and SMS together. The current change does not alter database defaults, add columns or create tables; registration always sends true explicitly, and preference updates persist either boolean.

Profile edits have no consent fields, so saving details cannot subscribe or resubscribe a user. `institutionName: null` clears the institution. One preference accepts true or false and applies to email and SMS together; channel-specific preference inputs are rejected. Separate consent-event history and durable suppression lists are deferred to the backlog at the user’s request.

Deletion requires literal `confirm: true` and a registered server session. The Core API removes the existing user row, excluding the deleted profile from active marketing recipients. No separate history or suppression record is retained in this phase. Contact messages, correspondence, activities and draws are not automatically deleted; backups have a separate lifecycle.

A story-question contact requires story context; general contact does not. The contact UI includes an expansion only for a registered user. All story links use the normal story view, which locks expansion display for unregistered users, including home examples and the weekly story. The server sends expansion text only for a registered reader and sends availability for the locked panel. [Auth](05-auth.md) owns access rules, including server checks.

## Exports and upstream

Import shared types through `@/lib/schemas` or their owner when necessary. The index re-exports schemas; there is no `lib/schemas.ts` file. [Upstream expectations](11-core-api-contract.md) maps these models to endpoints; upstream behavior not observable here is not guaranteed by this repository.

The client UserData, mutation responses, stores and NextAuth session expose only `marketingConsent`. There are no separate channel preference columns in the backend. Separate consent history and suppression records are deferred to the backlog.

Marketing preferences use a local draft and an explicit “שמירת העדפות” button. Checkbox changes and “ביטול שינויים” make no requests. Only a confirmed server result changes the user store. Failure preserves the draft for retry without reporting cancellation as complete. Saving profile details does not save a marketing draft.

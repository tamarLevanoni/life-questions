# UI principles and current appearance

## Goal

Keep the Hebrew interface accessible and consistent while allowing deliberate visual redesigns.

## Stable principles

- RTL-first: Hebrew labels, meaningful icon direction and logical spacing. The root has `lang="he" dir="rtl"`; use explicit LTR for email/code where appropriate.
- Keyboard support, visible focus, associated labels/errors, meaningful names for icon buttons and modal focus management.
- Readable contrast, touch-friendly controls, layouts that do not clip content or create horizontal page scroll.
- Use shared primitives/tokens where they own a repeated pattern. Fix shared behavior in the shared component; keep screen-specific layout local.
- Preserve loading, empty, error, disabled and authenticated/guest behavior during a visual change.
- Support light/dark themes; respect reduced-motion preferences.

## Sources in code

[`app/globals.css`](../../app/globals.css) owns theme tokens and shared visual utilities. [`app/layout.tsx`](../../app/layout.tsx) loads fonts. [`lib/config/category-colors.ts`](../../lib/config/category-colors.ts) owns category accents and fallback book icons. Component props/types own primitive interfaces. Read those sources instead of copying numeric values into documentation.

Prefer existing semantic tokens for shared colors. Introduce a shared token for a genuinely repeated new role; a single illustrative/brand-specific visual does not justify a global token or an architecture rewrite.

## Current appearance can change

The site currently combines teal/blue/orange brand accents, light/dark themes, translucent surfaces, gradients and section-specific illustrations/decorations. The layout loads Heebo and Secular One for Hebrew typography; CSS and components determine where each is used. The route-local [`SearchHeader`](../../app/search/_components/search-header.tsx) loads Noto Serif Hebrew through `next/font/google` for its centered editorial heading; it inherits the page background and uses a lighter teal in dark mode for contrast. A requested redesign may replace these visual choices.

`GlassCard`, `SectionHeader`, `PageShell` and `MotionFadeIn` are existing reuse points, not a mandate that every future card must look like glass or every heading have one size. Change the primitive when its shared design changes; avoid fighting it with repeated overrides.

## Shared shell and homepage

The shared header and footer use [`brand-surface`](../../components/layout/brand-surface.module.css) and [`brand-shell`](../../components/layout/brand-shell.module.css). In the light homepage theme, the header uses pale mint and the footer uses a deeper mint, both with dark green text. Elsewhere the sticky header uses the primary green surface and the footer uses the deeper primary green. The shop link uses a dark green background with a white label. On narrow screens, a disclosure contains the navigation, shop and account actions. It closes on navigation, when focus leaves it and on Escape, which returns focus to the trigger. At widths up to 720px, the site links and additional links sit in two columns, with the brand, contact details and legal links spanning the full content width. [Homepage integration record](../planning/done/homepage-integration.md).

The shared footer puts the design credit in the copyright row on desktop and on its own right-aligned line at widths up to 720px. Doron Meyer's underlined name links to his site in a new tab. [Footer component](../../components/layout/footer.tsx).

The shell and homepage use the existing Heebo body font and Secular One heading font. The scope class supplies local semantic roles for paper, sand and inverse surfaces, with values for both themes. The [homepage](../../app/page.tsx) composes the approved sections with local CSS Modules. Audience selection uses RTL Radix tabs laid out in two columns on narrow screens. The book shelf scrolls horizontally on narrow screens, and the story examples follow the content explanation in a single column. The FAQ uses native disclosures. Button and Input styles are opt-in classes for the existing primitives.

The hero starts with the same green as the header in each theme and fades vertically to a stronger tint, with a glow below the top edge. In the light theme, pale mint fades into the page background before the audience section. The light hero pairs dark green text with an orange search action. Mint also colors the homepage's feature surfaces, with softer versions of the audience tab colors. The hero illustration is the only preloaded homepage image. The shelf and rotating display choose transparent renditions for known cover URLs and load them lazily at sizes matched to each display. The original URL and category icon are fallbacks. The shelf uses the handoff palette mapped to each volume. The weekly video displays its YouTube thumbnail, with the story illustration as an image fallback. Activation creates the player with playback controls on the privacy-enhanced host. The player is removed when the reader leaves the homepage.

The hero stamp text and sparks, floating book, rotating covers and phone preview animate automatically while visible, including during keyboard focus and pointer hover. A thin line connects the four story steps. Hovering, focusing or activating a step highlights it. Hovering over the book turns a page. The stationary example cards surround the book on desktop and sit below it in a single column on mobile, with a slight overlap. Each card is a full-card link and shows the story's topic above its title, with an illustration when available. The first message in the WhatsApp preview shows the current weekly story when available. Reduced-motion preferences keep the illustrations still.

The homepage places the compact WhatsApp and weekly question cards in one RTL row above 720px, with the wider WhatsApp card on the right. At 720px and below, the WhatsApp card appears above the weekly question. The cards retain the weekly illustration, the tilted phone preview and their original links. The About page uses the compact WhatsApp card on its own. In the light theme, the cards use shared white surfaces with a subtle shadow, and the weekly story and video section sits on the page background.

## Search presentation

The search route uses the Stitch references for search controls and result cards while retaining the site's header, footer, background and fonts. Setup and results are separate views. The selected-filter summary is displayed only in results. Setup has two RTL Radix tabs: book/topic and sources; inactive groups are hidden and selections are retained. Cards use opaque theme surfaces, subtle borders/shadows and existing UI primitives. The free-text query is the visual priority: a primary-tinted container, primary border/ring and solid primary submit button contrast with quiet neutral filter cards and a softly tinted active tab. Filter tabs, headings and rows have no decorative icons; add/remove/clear actions use text. Checkbox indicators remain functional controls. The results loading variant of `SkeletonCardList` mirrors search cards without a profile avatar and respects reduced motion.

Setup sizes cards to their content instead of stretching them to fill the viewport. Compact controls, 26–40px field heights, small vertical gaps and a 28px mobile/32px desktop heading with 12px top/bottom breathing room on mobile and 16px on desktop keep ordinary search controls visible without page scrolling at tested sizes, including 360×640 and 1280×600. Desktop search has 30px of space below the sticky header and 48px before the footer. Mobile uses 20px side gutters, a 14px free-text input and 11px filter labels. Books occupy full-width rows above topics on mobile; desktop keeps the two columns. Mobile list height grows with the available viewport (up to 400px combined), allowing about five book and topic rows on a regular phone while keeping the search action visible on shorter screens. Book names use at most two visual lines, with their complete text retained in the accessible label and title. Viewport-based maximum heights account for the header and bound long selection lists and additional source rows; tags scroll horizontally. Very short viewports and text enlargement may require page scrolling to preserve reachable content. Scrollable checkbox rows establish a local positioning context for their hidden form inputs; even long reference lists must not extend the document past the footer. Results use normal page scrolling.

Search components own their final visual values; the route CSS module owns viewport height calculations and layout classes, without restyling descendants by their DOM position. Removing a result tag keeps keyboard focus on a surviving tag or returns it to the search controls when none remain. Removing a source row focuses the adjacent removal control, or the add-source button when the group becomes empty. Clearing a query or source selection returns focus to its input or trigger. Loading and result counts share one stable status region; skeletons are decorative.

Result counts come from the submitted API response. The current card contract has no thumbnail URL and search has no video-only or sort parameters; these reference-only features are omitted. Video badges still reflect `videoUrl`, and pagination remains “load more”.

## Acceptance for a UI change

Check desktop/mobile, both themes, RTL and keyboard use. Inspect applicable hover/focus/disabled/loading/error states. Use browser screenshots for visual review; do not make a changing page pass only by accepting an unexplained pixel snapshot. Functional tests should locate controls by accessible role/name, not Tailwind classes.

Read [Routes/forms](04-route-structure.md), [Interactions](08-modals-and-notifications.md) and [Quality](10-testing-and-quality.md). The local `life-questions-ui` skill routes design work to these sources without duplicating them.

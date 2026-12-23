# Services and Fold: local review

The draft catalogue is available in Vite development. The production bundle excludes its content
and redirects legacy catalogue URLs to Contact. The Fold remains available in both builds.
The existing hero media is unchanged. The [editorial expansion](editorial-preview.md) gives the
portal links to Blog, Projects, Partners and Contact. The editorial routes use the
open technical grimoire direction: dark ink, warm readable text, serif chapter headings,
cyan/violet accents, gold annotations and actual media and measurements. The left Mechamancy introduction opens
The Fold in a right-hand panel on desktop, or a full-screen panel below 1024 px. Contact in the
main navigation links to `/services`.
Hexanomicon remains reachable through the scene's book and relevant documentation links.
The right-hand panels use a dark translucent surface with background blur, denser on mobile.
Text stays fully opaque; browsers without backdrop filtering retain the solid panel background.

## Reader paths

- `/?intro=mechamancy` opens the left introduction, including its “Enter the Fold” invitation.
- `/?view=fold` explains open participation and the two commercial paths, with a direct contact
  email. School recruitment and local event plans belong in private company material.
- The portal opens `/playing-god`. The book opens Hexanomicon.dev.

The following links open the catalogue in development. Production redirects them to Contact.

- `/?intro=services` opens Project Concepts, with links to the catalogue and Partners.
- `/?view=services` opens Use cases: ten concept use cases across nine proposed Products.
- `/?view=services&case=drawing-to-animation` opens the first creative example: a drawing, one
  chosen movement and a short animation attempt. Its displayed example is a written brief, not a
  rendered video. The proposed initial workshop uses a manually operated external creative tool.
- `/?view=services&case=salon-client-visits` opens a shareable detail in the same panel.

The retained `/?intro=services` introduction offers “Explore use cases”, with the
subtitle “10 concepts to explore”, into the catalogue. Its delivery link opens Partners. The catalogue ends with its use-case
cards, without repeating the service pitch, foundation links or contact footer. No second Products
navigation item competes with these paths.
Existing `view=services` links remain valid.
Each case opens with a short explanation of the problem and proposed result, followed by three
brief steps, one naturally worded input/draft example, and human responsibility and limits.
Examples are manually written, not software execution results. The technical status remains in the Hexanomicon. These are concepts,
not delivered Products or client results.
Case details end with their responsibility and limits. The Fold links to Blog for learning and
Partners for projects and retains its own contact link.
They do not repeat a project-email button or community recruitment section. Mechamancy is the
single navigation entry to “Enter the Fold”; the community panel uses the same heading.

The Fold copy distinguishes a founder-led engagement with agreed pay for a contribution from an
independent engagement with optional paid core support. A separate section explains open projects
and confidential commissions: the delivery relationship does not determine the publication terms.
A client fee waiver does not change agreed contributor pay, and independent teams set their own
client terms. No percentage or automatic payment for member recruitment has been approved. The
public panel does not advertise faculty coordinator roles, their terms or a school gathering.

## Interaction

SvelteKit shallow state owns interactive introduction and panel navigation; query parameters
provide the initial server-rendered state and reloadable links. Back and Forward traverse the
panel history. Close preserves the most recent left introduction and restores its relevant
trigger. Direct catalogue/detail entry closes to Services; direct Fold entry closes to Mechamancy.
Leaving the site is never necessary to close a panel. The right header names the open panel and
offers Close.

At 1024 px and wider, the right dialog is nonmodal: the scene and left introduction remain
interactive, and Tab can leave the dialog. Switching or collapsing the left introduction keeps
the right case, filter and scroll position. Left changes replace the current shallow history
entry; closing afterwards preserves that latest left state instead of rewinding it. Escape in
the introduction collapses only the introduction; elsewhere it closes the right panel.

Below 1024 px, the full-screen dialog is modal, with inert background and Tab boundary wrapping.
Resizing changes the same dialog's modality while retaining its content. Focus moves inside when
the background becomes inert. Closing never takes focus away from a still-active outside control.
Returning from a detail within the open catalogue preserves the filter, card focus and list scroll.
Collapsing the introduction keeps its heading on desktop. On mobile it
hides the complete introduction and returns keyboard focus to the mage.

Below 1024 px, the initial scene shows the animation without an introduction or tab strip.
Selecting the mage opens Mechamancy. Closing the
introduction returns to the scene. The mage is a real link, so this entry also works without
JavaScript. Direct introduction, catalogue, detail and Fold links still open their requested
content immediately. The existing brand and source credit remain.

Introduction links, catalogue links and close links work without JavaScript. Filtering
requires JavaScript. Video is supplementary: the poster remains available, reduced motion uses
the still, and playback pauses when the document is hidden and resumes when visible if reduced
motion is not requested. The video source and poster follow the same portrait breakpoint as the
scene, including changes without a page reload. There are no manual animation controls in the
scene or panel header. Opening either right-hand panel keeps normal hero playback running,
including its loop/restart behaviour.

Services uses the two-line heading “From Idea / To Action”. It introduces agentic engineering
consulting, development and deployment, with a focus on privacy and sovereignty through local
hardware, anonymization and open-source software. The primary action opens the concept catalogue
as examples, with a separate explicit email contact.
The left introduction and Services catalogue omit the fee-waiver, confidentiality, formation and
commercial-start paragraphs. There is no scope-and-cost disclosure in the introduction. The Fold
retains its explanation of project participation and publication terms.

This is local review copy; scope, publication terms and delivery capability are agreed before work
starts. Removing introductory copy does not change the release boundary. Case metadata retains Concept
status, a specific description, canonical URL and social preview using the existing hero still.

## Content boundary

`src/lib/content/` contains the versioned public-safe catalogue review package. It contains no
private source snapshots, client PDFs or added media. Only `catalogue.json` is imported into the
rendered UI. The other JSON files record provenance, evidence and exact byte digests. The package
is marked draft and approval fields are empty. This does not record publication approval.

Revision `2026-09-10.catalogue.v4` restores problem context and more natural explanations to the
ten use cases while keeping their shorter structure, at the operator's request. It supersedes v3
and retains the original design-source references and content status. Illustration records and
their evidence digests match the revised examples; the detached
manifest pins the new exact bytes. No new execution evidence, assets or approval is asserted.

`npm run check` first verifies the pinned package using `scripts/verify-catalogue.mjs`, then runs
Svelte checks. `npm run build` also verifies the package before building; valid local drafts remain
buildable. The production build has no dependency on company folders. Formatting excludes
the pinned JSON bytes deliberately; changes to that copy require a new reviewed package revision.
Other interface copy and existing hero assets must be included in the eventual
release review alongside the exact repository revision.

`npm run check:release` is a separate preflight for the catalogue's publication records. It
requires a `current` package, matching approval digest, approver/date, recorded provenance and
`publication_rights_status: approved_for_publication` for the package and every artifact. It
checks records; it cannot grant approval. The current draft correctly fails this preflight.
A deployment that includes the catalogue must run it alongside the ordinary checks and bind the
reviewed repository revision, interface and media to the release. The editorial build excludes the
draft, so it does not need to assert catalogue approval.

`npm run test:catalogue` checks draft/approved/superseded transitions, missing approvals and rights,
stale digests and payload tampering in temporary synthetic fixtures. It never alters the pinned
content. A scoped npm override uses `cookie` 0.7.2 under SvelteKit to resolve its serialization
advisory. Review removal of that override when SvelteKit updates its upstream dependency; the
framework versions remain unchanged.

## Validation and review

Run `npm run check`, `npm run lint`, and `npm run build`. The local preview command remains
`npm run dev -- --host 127.0.0.1` on port 5190.

Browser review covers desktop and 320/390/768/1024 px layouts, both left introductions, portal
entry, case filtering, detail return with scroll and focus restoration, close from direct and
nested entry, independent desktop controls, responsive modality, mobile Tab containment and
JavaScript-disabled reading. Video checks cover continued playback with an open panel, the ended
handler, absence of manual animation controls, hidden-tab pause/resume, both orientation changes
and reduced-motion changes. The
mobile check begins with no tabs, then opens the mage, switches introductions and closes back to
the scene. Confirm that “Explore use cases” opens the existing catalogue and the separately named
email links open email. Confirm the simplified Services copy and the “Enter the Fold” entry in
Mechamancy, with no repeated email button or Fold recruitment block in case details. Screenshots and
the private campaign handoff remain outside
the repository. Public release and Cloudflare deployment wait for the operator's review.

## Project Configuration

- **Language**: TypeScript
- **Package Manager**: npm
- **Add-ons**: eslint, prettier

---

# AGENTS.md

Mechanimous is a learning-led public showroom and publisher project. The public project description,
current working direction, and publication boundary live in [README.md](README.md).

## Working contract

- The operator writes the application while learning Svelte.
- Default to explaining one small step, letting the operator perform it, and then reviewing the
  result.
- Do not create a framework scaffold, `src/`, components, routes, dependencies, or deployment
  configuration unless the operator explicitly asks for that exact action.
- Keep the marketing site separate from LychD and its technical documentation.
- Treat every committed static asset as public. Never make a build depend on private company/client
  files or publish material without the status, evidence, rights, provenance, and approval required
  by the README publication boundary.
- Never place API keys, credentials, client data, or other secrets in browser code or Git.

## Visual direction

- The operator explicitly withdrew minimalism as the guiding rule after rejecting sparse,
  generic blog revisions. Prioritize a distinctive Mechanimous identity, substantive explanations
  and a coherent visitor journey. Never hide essential hardware specifications or measured gains
  just to shorten a page.
- Treat the content as an open technical grimoire: dark ink, warm readable text, editorial serif
  headings, precise technical notation, authored diagrams and real artifacts. Cyan/violet retain
  the portal's identity; restrained gold annotations support the document character.
- Preserve the original animated mage as the entrance. Dark is the only theme. The following
  pages need an equally deliberate identity and useful information, not a generic dashboard skin.
- Navigation is **Blog · Partners**. Keep the existing editorial routes and their deep links. Adjacent
  GitHub and YouTube icons link to `https://github.com/hexanomicon/lychd` and
  `https://www.youtube.com/@mechanimous`. The Blog's `#youtube` anchor is retained.
- Keep navigation geometry identical between the portal and editorial pages at each breakpoint.
  The compact panel stays fixed; only its background opacity and active section change. On narrow
  screens it sits above the brand, which can scroll away on editorial pages.
- The author's name is **Zenith Runeblade**. **Magus** is his designation, not his name. Use the
  full name in bylines, author metadata and attribution. Visible signatures, including Blog and
  the footer, show only **Zenith Runeblade**, without a designation suffix. Preserve Magus in
  the existing mythic copy where it is not an author signature.
- Blog introduces Zenith, then leads with the scene making-of and philosophy. Preserve the personal
  workstation archive and benchmark crosslinks below. Preserve the existing anchors. Topic tags
  are Research, Workflows, Philosophy, Hardware and Tweaks;
  `/blog?tag=…` filters the list. Philosophical essays retain the author's full text and original
  titles, with the same author attribution and no invented publication date.
- The Contact page uses the existing `/services` URL for architecture and creative conversations.
  Partners features Snayu for LychD core development, global software delivery and its initial
  on-site work in India and nearby Asian markets.
  Keep the Fold public and the draft concept catalogue in development. Its legacy production
  query URLs redirect to Contact.
- Do not restore the removed Strix/Zotac vendor-identity or cross-flash narrative. Keep the ReBAR
  article focused on mapping and its relation to P2P; retain relevant benchmark conditions and
  evidence limits without turning the removed anecdote into a feature again.
- Explain each intervention through its problem, change, observed or measured result and limits.
  Link the machine, tweak record, controlled benchmark and resulting workflow in both directions.
- Full build specifications stay visible. Distinguish measured gains, uncontrolled observations
  and unmeasured benefits; a large figure or poetic title cannot substitute for an explanation.
- Give each topic one detailed home. Index pages should identify useful destinations, not retell
  their articles or duplicate another index. On Build, keep each intervention's change, result,
  limitation and study link together once. Keep the software environment at the end of Build.
  The original terminal screenshot is archived outside the public checkout.
- Benchmarks starts with measured modality, then model, engine and quantization/precision.
  Keep one explorer while the catalogue is small. Only measured configurations enter it;
  unmeasured categories may link to workflow articles without presenting them as benchmark results.
- Show each benchmark's per-GPU power limits and recorded P2P/ReBAR/VBIOS conditions before
  interpreting gains, including what changes between arms. Never infer enabled transport from an
  installed patch or historical test conditions from the current Build page. Date earlier snapshots
  explicitly when a campaign did not recheck them, and link the relevant intervention record.

## Svelte agent workflow

For every Svelte or SvelteKit question or change:

1. Start with the current official [Svelte AI instructions](https://svelte.dev/docs/ai/instructions)
   and [Svelte skills](https://svelte.dev/docs/ai/skills).
2. Use the official Svelte MCP `list-sections` first, select relevant sections by their use cases,
   and retrieve all of them with `get-documentation`.
3. Load the official `svelte-core-bestpractices` guidance before analyzing or changing Svelte
   components or modules.
4. Inspect installed versions and the lockfile before giving version-sensitive advice.
5. Run `svelte-autofixer` on every changed `.svelte`, `.svelte.ts`, or `.svelte.js` file until it
   returns no actionable issue or suggestion.
6. Run the project's checks after they exist. Never invent a passing result.

When callable MCP tools are unavailable, use the official CLI:

```bash
npx @sveltejs/mcp list-sections
npx @sveltejs/mcp get-documentation '<relevant-sections>'
npx @sveltejs/mcp svelte-autofixer <path> --svelte-version 5
```

New code uses current Svelte 5 syntax: runes, event attributes, snippets, keyed identities, and
native accessible HTML/CSS. Prefer `$derived` over state propagation in `$effect`, and respect
`prefers-reduced-motion` for animation.

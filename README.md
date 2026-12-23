# Mechanimous

The animated mage welcomes visitors to Mechanimous. The portal and its Playing God link open
the [illustrated essay](https://mechanimous.ai/playing-god). Projects also links to the Garage
prototype, where uploaded photos and demo inquiries stay in the visitor’s browser.
The main navigation covers Blog, Projects, Partners and Contact. Partners features
[Snayu](https://snayu.ai/), the independent India-based team that develops LychD’s core and delivers
custom software worldwide, including in Europe. It is starting its on-site work in India and nearby
Asian markets.
Zenith Runeblade handles global marketing and creative work at Mechanimous and is the main sponsor
of LychD.
GitHub and YouTube icons beside the navigation lead to [LychD](https://github.com/hexanomicon/lychd)
and the [Mechanimous YouTube channel](https://www.youtube.com/@mechanimous).
The current **open technical grimoire** direction combines dark ink,
warm text, serif chapter headings, cyan/violet details and gold annotations. Build keeps the entire
hardware specification visible beside the actual workstation, CPU/PCIe topology and physical slot
layout. Three detailed intervention stories explain the problem, change, gain and limits.
Blog opens with **Playing God**, introduces **Zenith Runeblade** and keeps the
workstation notes in an archive below. Topic links filter Research, Workflows, Philosophy, Hardware and Tweaks,
with relevant benchmarks linked beside the interventions. Both earlier essays retain the full original text.
Workflow prerequisites appear before their galleries, with a blank experiment record to download.
Benchmarks browses modality → model → engine → quant/precision, then three studies and thirteen
selected prefill extracts grouped by study, context and cache state. The P2P study has an interactive
first-token comparison; configuration and evidence limits remain explicit. Build ends with the
everyday software environment. Contact uses the existing
`/services` URL for architecture and creative conversations and links to Partners for delivery.
The old tweak and workflow indexes redirect there instead of repeating the same content.
See [the editorial preview](docs/editorial-preview.md) for routes, sources and verification;
[the showroom preview](docs/showroom-preview.md) covers the retained concept catalogue and Fold.
The production build includes the editorial site and the Fold. The draft concept catalogue is
available in development. In production its earlier query URLs redirect to Contact.
Publishing a catalogue still requires a current approved publication package.

The editorial preview began on **2026-11-06**; Build was reorganized on **2026-11-08**. The editorial
index, Business label and subsequent visual revisions were added on **2026-11-09**. Journey,
Business, measurement-reading, author identity and reading-order refinements followed on
**2026-11-10**. The current direction
supersedes the sparse minimalist treatment at the operator's request. These dates
do not establish publication approval or deployment; the preview remains available for local review.

Mechanimous is Zenith Runeblade’s atelier and publisher for films, experiments, essays and notes on
agentic systems. It is also the intended renderer for reviewed Product stories. The existing concept
catalogue retains its draft status.

## Stack

- Svelte 5 and SvelteKit
- TypeScript and Vite
- Cloudflare adapter
- Static media in `static/`

## Develop

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 5190
```

Open `http://127.0.0.1:5190/`.

Run the project checks with:

```sh
npm run check
npm run lint
npm run build
```

## Project layout

- `src/routes/+page.svelte` — the landing page, hero scene, panels, and interactions
- `src/routes/+layout.svelte` — top-level route composition
- `src/routes/{build,blog,partners,workflows,benchmarks,services}/` — editorial pages and articles
- `src/lib/components/` — shared navigation and page metadata
- `src/lib/editorial/` — curated workstation, workflow and measurement data
- `src/lib/editorial.css` — shared editorial layout and design tokens
- `src/app.html` — document shell and favicon
- `static/` — public images, videos, brand assets, and `robots.txt`
- [Editorial preview](docs/editorial-preview.md) — local routes, source notes and verification
- [Showroom preview](docs/showroom-preview.md) — local review status, reader paths, content boundary,
  and verification checklist
- [Catalogue verifier](scripts/verify-catalogue.mjs) — verification of the pinned public-safe package
- [Public catalogue package](src/lib/content/) — pinned catalogue and provenance JSON; preserve its
  exact bytes and use a reviewed package revision for changes

This README and the preview documents are the public repository's entry points. Company planning
has a separate local `company/index.md` outside this checkout. That index and the material it routes
are not public-site inputs or publication approval; do not copy private company or client files here.

## Hero generation

The published hero stills and video loops were made locally in ComfyUI on a single NVIDIA GeForce
RTX 3090 with 24 GB of VRAM. Qwen-Image 2512 FP8 was used to generate and refine the desktop and
portrait stills. Those keyframes were then animated with the LTX-2.5 First & Last Frame to Video
workflow. Using the same composition as the first and last frame makes the generated motion return
to its starting point for a seamless loop. The resulting renders were encoded as web MP4 videos with
WebP poster and fallback images in `static/`.

The published mobile video preserves its ComfyUI workflow metadata. Its recorded LTX render used the
distilled 22B INT8 model, the same `mechanimous-mobile-frame.png` image for both frame inputs, a
6-second duration at 720 × 1280 and 24 fps, seed `1065326121348583`, and prompt enhancement disabled.
The exact Qwen still-image prompt was not preserved in this repository; the exact LTX motion prompt
is reproduced below from the video metadata.

<details>
<summary>Exact mobile LTX-2.5 motion prompt</summary>

```text
A living, atmospheric 6-second seamless idle loop of the robot-lich holding the Hexanomicon.

The robot-lich moves with a slow natural idle rhythm. Its whole body gently sways in the cold
mountain wind, with subtle movement through the shoulders, torso, arms and legs. The raised
mechanical hand moves slightly with small natural finger articulation, but it does not cast or
produce any magical energy.

The long torn cloak, hanging fabric and loose robe edges flow visibly in smooth overlapping waves.
The Soulstones at the belt react naturally to the body and cloth movement with a small delayed sway,
while their existing green eye light remains unchanged.

The Hexanomicon stays securely held by the character but moves naturally together with the
supporting arm. Its open pages gently lift, flutter and settle. Cyan runes and soft magical particles
emanate exclusively from the open pages of the book. The energy slowly rises directly above the
Hexanomicon, curls gently around the pages and dissolves into the air. No energy travels toward or
emerges from the raised hand.

The dimensional portal remains in its original shape and position while its purple and electric-blue
interior energy slowly flows and ripples. Light moves gently along the fractured edges, and nearby
fragments drift only slightly.

Cold mist below the character and between the mountain peaks slowly rolls sideways and curls around
the rocks. The distant sky and mountains remain coherent and stable.

The hood remains a completely dark faceless void with no eyes. All movement is fluid, natural and
continuously overlapping. The body, hand, cloak, book, portal energy, fragments and mountain mist
smoothly return to their original state by the final frame, creating a seamless idle loop.
```

</details>

## Publication boundary

Mechanimous is the public showroom and publisher for approved Product stories. It is not a legal
entity, a LychD runtime office, or the canonical owner of Product, Composition, evidence, or
delivery truth. The editorial expansion is not evidence of delivered Products.

Future Product pages, demos, screenshots, reports, and case studies enter this repository only as
reviewed public packages with a pinned source revision and digest, publication revision and package
digest, asset-manifest digest, evidence references, content status, evidence class, rights and
provenance, canonical URL, and supersession record. Approval binds the exact public package digest;
changing copy or assets requires another revision and approval. Use **Concept**, **Prototype**,
**Pilot**, and **Available** literally. A pilot design, proposal, plan, or staged-only idea remains
**Concept** until a named evaluation starts. A synthetic demo is not a client case study, and
public source alone does not prove that a complete Product is FOSS or delivered.

The production build must remain independent of private company or client files. Anything committed
under `static/` is public even when unlinked; `robots.txt`, an obscure URL, or `noindex` is not
privacy or access control. Public assets must be synthetic, independently licensed, explicitly
approved internal material, or client material with exact publication permission.

Mechanimous may explain and render approved truth, but edited marketing copy never flows back into
technical or Product authority. It must not present Mechanimous s. r. o. as an existing operator or
counterparty until incorporation and the exact public identity are verified.

## Rights

The source code is licensed under MIT; see [LICENSE](LICENSE). Visual assets, videos, brand marks,
logos, and written content remain all rights reserved unless a file or folder states otherwise.
The MIT license does not grant permission to reuse those materials.

Some visuals were generated or assisted with AI tools and are disclosed on the live page.

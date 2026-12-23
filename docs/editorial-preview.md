# Editorial expansion: local preview

Prepared on 6 November 2026, with Build reorganized on 8 November and the editorial index, Business
label and subsequent visual revisions added on 9 November 2026. The 16 November 2026 revision
leads with the creative work, clarifies partner roles and replaces the old sales page with Contact.
The public build excludes the unapproved concept catalogue. Legacy concept URLs redirect to
Contact. The Fold and editorial routes are available in production.

The 20 November review leaves Snayu as the only listed partner and connects the shared navigation
and Blog channel entry to `https://www.youtube.com/@mechanimous`. Research is a filter over the
existing essays and P2P experiment, with onward links to Transmutation, the Tree of Life and
Transcendence. Article titles and navigation have larger touch targets.

The November preview passed Svelte check, source ESLint, targeted formatting, the production build, 16 content
pages, 88 anchor references and 19 media paths. Browser review covered 320/390 px phones, a 768 px
tablet and desktop, article opening, essay contents, Research filtering and browser Back. The
production bundle passed metadata and channel-link checks on all 16 content pages. The separate
`check:release` gate still fails because the pinned concept package is a draft and requires a current
approved publication package. These local checks do not record deployment.

The homepage retains the existing animated mage. Its translucent Mechamancy panel blurs the
scene behind readable text. The portal and the Playing God link above the GitHub credit open
the illustrated essay. Global navigation leads into
a separate dark editorial layout. The current direction is an **open technical grimoire**: deep ink, warm readable text,
serif chapter headings, cyan/violet accents and gold annotations. Compact single-line navigation,
asymmetric editorial spreads, meaningful margin notes, authored diagrams and real artifacts carry
the identity. This supersedes the sparse minimalist revision: essential specifications,
explanations and measured outcomes are visible, with enough detail to support a practical decision.
Dark is the only theme, including native form controls; there is no light mode or theme switch.
The mage is not rendered behind articles.
The editorial header uses the original coloured rune at a larger visible size, with its dark
matte suppressed in CSS. The wordmark reads “Animated Systems”, matching the portal; the footer identifies
the author as **Zenith Runeblade**, with the same name-only signature on Blog. Article bylines and
structured metadata use that name. Magus remains part of the mythic vocabulary, without a suffix on
the author's signature. The masthead scrolls away while the compact navigation stays fixed.
The portal and editorial pages share the same navigation position, dimensions and typography;
only the panel opacity and active-section underline change. It sits at the upper right on desktop
and above the brand on narrow screens. A stable scrollbar gutter prevents sideways movement when
opening a scrollable article from the portal. The logo returns to the portal, without a second
“Back to the portal” link competing with the menu.
GitHub and YouTube icons sit beside the shared navigation. GitHub links to
`https://github.com/hexanomicon/lychd`; YouTube links directly to
`https://www.youtube.com/@mechanimous`. The existing `/blog#youtube` anchor remains a channel entry.

## Routes

| Route                                    | Content                                                                                                                 |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `/build`                                 | Workstation photograph, visible full specification, CPU/PCIe and GPU-slot diagrams, interventions and measured outcomes |
| `/blog`                                  | Playing God, Zenith’s introduction, making-of, philosophy, YouTube note and workstation archive with topic filters      |
| `/playing-god`                           | Illustrated essay with inline sources and a final droplet that reveals a Hexanomicon link                               |
| `/doom`                                  | 308 redirect to `/playing-god`                                                                                          |
| `/projects`                              | Playing God and the Garage prototype                                                                                    |
| `/garage`                                | Browser-only showroom and dealer demo                                                                                   |
| `/blog/the-bridge-that-was-never-needed` | The complete essay on alignment, identity, answerability and plurality                                                  |
| `/blog/trimurti`                         | The complete Trimurti essay, titled Echoes of the Eternal: Ancient Wisdom in Modern Discovery                           |
| `/build/tweaks`                          | 307 redirect to `/build#interventions`                                                                                  |
| `/build/tweaks/rtx-3090-repad`           | Strix pads, paste and temperature observations                                                                          |
| `/build/tweaks/rtx-3090-p2p`             | P2P driver intervention, validation and link to the measured study                                                      |
| `/build/tweaks/rtx-3090-rebar`           | ReBAR and BAR1 mapping, physical VRAM and the separate P2P intervention                                                 |
| `/workflows`                             | 307 redirect to `/blog#make-a-world`                                                                                    |
| `/workflows/qwen-image-local`            | Qwen-Image model files, preparation, iteration, three examples and a blank experiment record                            |
| `/workflows/image-to-video-local`        | I2V/T2V examples, exact archived mobile workflow, replacement still and reuse instructions                              |
| `/benchmarks`                            | Modality → model → engine → quant/precision explorer, three studies and thirteen selected prefill extracts              |
| `/benchmarks/rtx-3090-p2p`               | P2P off/on/off experiment, interactive first-token comparison, methodology, limitations and CSV                         |
| `/benchmarks/rtx-3090-power-limits`      | Power-limit experiment, GPU energy, cooling and CSV                                                                     |
| `/benchmarks/rtx-3090-airflow`           | Historical automatic-airflow comparison at unchanged GPU settings, thermal outcome and limits                           |
| `/services`                              | Contact Zenith about architecture or creative work and find Partners                                                    |
| `/partners`                              | Snayu’s LychD core development, worldwide software delivery and initial on-site focus in India and nearby markets       |

Navigation includes **Blog · Projects · Partners · Contact**. Blog owns the active state for the retained
workstation, workflow and benchmark routes. Contact remains accessible from the portal and footer.
Partners currently features only Snayu. Its mark comes from
[Snayu’s official site](https://snayu.ai/brand-icon.png?v=2).
The Build overview contains no component prices or purchase sources. Its full hardware table is
always visible and becomes stacked component records on a narrow viewport. The photograph, CPU/PCIe
topology and physical slot diagram explain the actual arrangement.
The software environment remains at the end of Build (`#environment`), after its workflow links.
The original terminal screenshot is archived outside the checkout.
The hardware aside no longer repeats the software note; there is no extra contents entry.

Build now has three main sections: components, topology and modifications. Each modification keeps
its change, result, evidence limit and detailed links together. Airflow and power studies are compact
related entries; there is no second P2P card or repeated portal feature. The full hardware table,
both diagrams and the three detailed tweak articles remain available.

Blog leads with Playing God, followed by Zenith’s introduction, LychD compositions, the scene making-of and two philosophy
essays. The YouTube note precedes the workstation archive. Relevant benchmarks sit alongside the
intervention entries. The existing `#know-the-machine`, `#make-a-world`, `#philosophy` and
`#youtube` anchors remain available.

The topic filter uses `/blog?tag=research`, `hardware`, `tweaks`, `workflows` or `philosophy`; All returns to
`/blog`. The same topic links appear on article entries and their destination pages. Filters render
on the server and work with browser history. The
`#philosophy` section contains two complete essays from the operator-designated `philosophy/best`
collection. Both retain their authored wording, original titles, heading structure and emphasis;
Trimurti's inline Markdown math notation is presented as Ω. No publication date is invented.
Each essay includes a contents list and a link to the companion essay. Tags also appear in article
metadata. These are authored philosophical essays, not LychD implementation or delivery records.
The build uses self-contained route markup and does not read the external philosophy collection.

The imported source snapshots are `the_bridge_that_was_never_needed.md`
(SHA-256 `44bc3b950ea3a8bdfff3ec13ad46c4e496b0d935de86fc509605f107387a0f7b`)
and `Trimurti.md`
(SHA-256 `91e874ed36f4bf8d086f636738ad9517386c621433186168fb8a46012a116522`).

The 10 November 2026 philosophy/tag follow-up passed `npm run check`, `npm run lint`,
`npm run build` and the official Svelte analyzer review. The local HTTP audit covered 15 content
pages, 27 local page targets, 169 anchor references and 27 assets without errors. Browser checks
covered topic selection and Back navigation, opening both essays, a mobile contents jump and the
companion link. Both essays and the filtered list fit a 320 px viewport without horizontal overflow.

At the operator's request, the vendor-identity and cross-flash anecdote has been removed from the
public narrative. The ReBAR article now explains the mapping window, physical VRAM and why working
P2P requires separate verification. Historical power limits, transport states and relevant firmware
conditions remain part of the benchmark records; no ReBAR performance gain is invented.
The old `/build/tweaks` and `/workflows` indexes return local-preview 307 redirects to the respective
Build and Blog anchors; incoming UI links point directly to those anchors. Their child article URLs
are unchanged. The sitemap excludes the two aliases. Contact uses the existing `/services` route.

The logo returns to the scene. Contact opens `/services`. Blog keeps the scene making-of at
`/blog#make-a-world`. The Mechamancy introduction and Fold keep their existing links.
Production redirects the concept catalogue to Contact. See [the showroom preview](showroom-preview.md)
for those interactions.

Both workflow articles place their existing “Start with / Leave with / The record” summaries before
the galleries. Qwen's record section offers a blank
[`experiment-record.md`](../static/editorial/workflows/experiment-record.md) for model revisions and
precision, software versions, inputs and settings, the changed variable, outputs and observations,
and optional cold/warm timing boundaries. LTX links to that same record home and ends with onward
links to the finished scene, the workstation and its archive import steps. The template contains no
prefilled run claims and does not turn the archived workflow into a verified installation recipe.

Benchmarks is one URL-backed explorer, ordered **Modality → Model → Engine → Quant / precision**.
Its categories are LLMs, Vision LLMs, Image generation, Audio and Video generation. The only measured
branch is currently LLMs → Qwen3.8-27B → vLLM → W8A16. Singleton choices render as values;
additional measured configurations can expose selectors. The catalogue identifies Qwen3.8-27B as
the recorded model/API name and retains the P2P report's `qwen3_5` architecture; neither supplies an
exact checkpoint identity. It shows TP2, MTP3 and one active sequence. The displayed engine version
belongs to P2P and power, not the airflow extract, which does not specify a version. W8A16 describes
weights and activations; P2P and airflow record FP8 KV cache separately, while the power extract does
not independently enumerate KV precision.

Each study shows its test conditions before the results: the power limit **per GPU**, actual P2P
transport, and ReBAR/VBIOS evidence, with links to the relevant intervention stories. Catalogue
study entries and measurement rows also retain per-GPU limits and P2P state. The P2P campaign keeps
250 W per card and the patched driver fixed while switching NCCL transport off/on/off. Airflow keeps
250 W per card and P2P enabled; the power campaign keeps P2P enabled while visiting
250 → 270 → 260 → 280 → 250 W per card. A patched driver alone does not establish enabled transport.

The 10 September first-boot check recorded 32 GiB BAR1 and VBIOS `94.02.42.80.9F` on each card.
Later campaigns document unchanged firmware but do not report fresh BAR1 checks; their conditions
retain that earlier snapshot's date. All three campaigns follow the upper Strix's 27 August repad
and repaste. Cooling remains campaign-specific: established GPU curves for P2P, fixed GPU curves
with varying motherboard policy for airflow, and fixed v4 automatic policy across the power visits.
The manifest's per-study `testConditions` records preserve these distinctions.

The three studies contribute thirteen selected prefill extracts in eight groups defined by study,
context class and cache state. Study, Context class, Cache state and Order by filters are URL-backed;
prefill ordering stays within each group. Comparison guidance precedes the controls. Links lead to
the first-token, 128K request/decode and temperature results that the prefill extracts do not cover.
The downloadable [configuration and evidence manifest](../static/editorial/benchmarks/configuration-evidence.json)
keeps per-study settings, versions and omissions explicit: aggregate files support inspection and
figure reconstruction, not rerunning the campaigns or recalculating paired effects from repetitions.
Category and filter selections survive reload and browser history.
Unmeasured categories show an explicit empty state. Image and video link to workflow articles, not
invented results; Qwen-Image is a model under Image generation, not a modality. Audio records must
retain their STT/TTS task, language and dataset when measurements become available.

Contact has a direct email link for architecture questions and creative collaborations. Partners
routes business validation, software delivery and on-site rollout. Blog links to the Hexanomicon
for LychD compositions and identifies the creative scene as ComfyUI work.

## Content model

Each section has a different job. **Build** is the reference for this physical machine and its
modification history. **Blog** presents the creative work, philosophy and personal archive.
**Benchmarks** owns the historical measurements and the conditions needed to interpret them.
**Partners** describes who can help with a project. A story belongs where its main question is answered; related sections
link to it rather than copy it. Short result summaries can orient a reader arriving directly at an
article, but full result tables belong to the benchmark study. The P2P driver story retains its
practical outcome and implementation details while delegating the first-token comparison to the study.
The P2P study's first-token comparison replaces its previous TTFT table with a cold 8K/32K/64K
selector and a common-scale view of both off-arm medians and the enabled arm. It distinguishes the
differences between arm medians from the matched prefill/decode effects and retains the CSV.
The benchmark index owns catalogue navigation, recorded configuration, extract filters and metric definitions.
Full study routes retain their tables, methodology, CSVs and evidence limits.

The useful chain is machine → intervention → measurement → practical choice or output. The reverse
links matter too: a benchmark reader can inspect the hardware, and someone arriving through the
hero workflow can find the setup behind it. Repair observations and controlled measurements keep
their distinct labels even when their stories are adjacent.

The structure can grow without adding empty navigation. A future Linux deployment workflow fits
the Blog's reading sequence; a second actual machine can justify a Builds index. Shared GPU stories
can be referenced from both machines while keeping their historical setup and original address.
The YouTube channel is `https://www.youtube.com/@mechanimous`. The shared navigation icon and
the compact `/blog#youtube` entry link directly to it. Individual videos can be added to their
corresponding articles when a specific URL is supplied.

## Sources and editorial limits

The new pages use selected operator-owned hardware notes and media from Blueprints, plus the
existing public repository's hero-generation record. They are independent of private files at
build time. Local source archives are not copied into this checkout.

- **Build:** the operator's hardware inventory, dual-3090 buying guide, GPU topology, Strix repad,
  ReBAR/BAR1, P2P and airflow notes. `workstation.jpg` is the supplied `pc_setup` photograph.
  The slot illustration follows the original buying-guide artifact: upper GPU, one free position,
  lower GPU. Its numbering is relative to the upper card, not asserted chassis numbering, and is
  not a centimetre measurement. Purchase information has been removed from the rendered Build and
  its component data. No construction date is invented. Repair temperatures remain observations
  under different power conditions, not a controlled before/after benchmark. The LACT “VRAM” channel
  is explicitly a reported channel, not a confirmed or calibrated memory-junction measurement.
  ReBAR mapping and peer access are separate states. The article explains their recorded relationship
  without presenting a firmware-compatibility claim or an isolated ReBAR speed result.
- **Workflows:** the Qwen-Image/ComfyUI/Podman and video-generation/ComfyUI/Podman notes. The five
  selected JPG/MP4 files in `static/editorial/workflows/` are unchanged copies of buying-guide
  media. The typographic T2V poster is new interface artwork, not a generated video frame. The
  existing hero assets are reused. The original Qwen prompt is missing; the preserved mobile
  LTX metadata is distinguished from the separate example clips. The downloadable 71,316-byte
  mobile workflow is the exact JSON embedded in the existing public MP4. Its provenance pins the
  original video, extracted graph and replacement WebP. Both original PNG inputs must be replaced;
  import/render compatibility has not been freshly revalidated. This is an archived render recipe,
  not a portable ComfyUI installer.
- **Benchmarks:** the 10 September 2026 P2P report, 13 September automatic-airflow report and
  14 September fine-power report.
  Sanitized aggregate CSVs and `static/editorial/benchmarks/provenance.json` retain figures,
  source digests and scope. No raw payloads, machine identifiers or source paths are published.
  Scenarios are not independent model reviews. Task describes measured input, not every model
  capability. P2P includes first-token time; power compares elapsed time and GPU energy on clearly
  named workloads; airflow reports a thermal gain with its chronological comparison limits.
  No image, vision, video or speech result is invented.

The pinned catalogue files in `src/lib/content/` are unchanged. These editorial notes and media
remain part of the local review; catalogue validation does not approve the new pages for release.

## Next editorial work

This is a prioritized backlog grounded in existing source material, not a list of delivered pages
or publication approvals. Each addition needs its own public-safe source selection and review.

1. **Prefix cache in practice.** Turn the recorded cold, primed and evicted-prefix sequence into
   a clear latency story and small comparison diagram. Distinguish reused input work from model
   speed, preserve the failed calibration, and label the historical runtime rather than implying
   a fresh measurement of today's service.
2. **A reproducible ComfyUI installation.** Fill the installation gap before the existing image workflow.
   The archived LTX graph is now available; a portable installer still requires reconciling the
   older mutable image reference with the newer local ComfyUI profile, pinning a reproducible image
   and verifying the launch, GPU access,
   mounts and first generation. A recorded workaround alone is not a current portable installer.
3. **Canvas and Creation stories.** Explain the LychD compositions through concrete operations
   and their documented evidence boundaries. Use canonical public documentation, distinguish
   implemented surfaces from designed behavior, and prepare any examples or screenshots as
   reviewed public material. A composition story does not establish a delivered Product.
4. **Runtime and update recipes.** Resolve current service ownership before adapting historical
   model-launch artifacts. Separate functional smoke checks from performance campaigns and host
   update verification from a successful new boot. The documented BLS/ESP work and any proposed
   fresh-install automation need their own verification before becoming downloadable instructions.

## Rendering and discovery

Pages render readable HTML on the server. Shared metadata supplies unique titles, descriptions,
canonical URLs, social cards and Article/WebPage JSON-LD. The sitemap includes the real article
routes, with no guessed publication dates. Development pages carry `noindex, nofollow`.
The language is English; translated URLs and `hreflang` should be added only when translations
exist. Filters require JavaScript; the initial benchmark dataset is rendered without it.

Images declare dimensions, article media loads lazily where appropriate, and clips use native
controls. Full specifications and measurement configuration remain visible. Optional commercial terms
and the email draft use native `details` and `summary`.
The shared layout includes a skip link, active navigation and reduced-motion CSS.
Wide data tables scroll inside their containers on narrow screens.
Benchmark figures have separate narrow SVG layouts generated from the same public CSVs. Their
labels remain readable without panning a desktop plot. Wide measurement tables expose named,
focusable scroll regions with visible focus; arrow keys can reveal the remaining columns.

## Local review

Run `npm run dev -- --host 127.0.0.1 --port 5190` and open `http://127.0.0.1:5190/`.
Required gates remain `npm run check`, `npm run lint` and `npm run build`. Review desktop and
narrow layouts, route transitions, filter combinations/reset, article links and media, and
the email draft's destination and encoding. Screenshots belong outside the repository.

The following three review records cover earlier revisions, before the subsequent 9 November
minimalist redesign. They do not establish validation of that redesign.

The implementation was checked in the local browser on desktop and at 320/390 px, with scene
navigation also inspected at 768/1024 px. All routes fit the 320 px viewport; wide tables retain
their own scroll areas. Combined benchmark filters, numeric ordering, empty results and reset
were exercised. The email-draft destination and encoded content were checked without sending.
The original eight routes returned server-rendered headings, distinct metadata and valid JSON-LD;
their editorial media returned successful responses. The existing Fold open/close and navigation
back into the editorial site were also reviewed.

The 8 November Build revision was checked at desktop, 320 px and 390 px. The overview, story index
and three articles fit both narrow viewports, including the slot diagram; story links and the
next-story navigation were exercised. All twelve editorial routes returned server-rendered
headings, distinct metadata and valid JSON-LD. Their canonical URLs match the sitemap, and all
26 resolved internal route/media URLs returned successful responses. The Build response contains
no purchase-source or price information. Svelte check, lint, production build and the official
Svelte component analyzer passed.

The 9 November navigation and Blogs index were checked on desktop and at 320/390 px. All seven
story links target the original pages; workflow, Build-note and benchmark navigation retains its
correct active section. Homepage portal and Business links were exercised. All thirteen editorial
routes passed the server-rendered heading, distinct metadata, canonical/sitemap and JSON-LD checks;
all 27 resolved internal route/media URLs responded successfully. Project check, lint and build
passed. The Svelte analyzer found no actionable findings: its homepage effect suggestions were
reviewed against the existing video playback calls, which do not propagate Svelte state.

The subsequent 9 November minimalist redesign passed project check, lint and production build.
The changed Svelte components have no actionable analyzer findings; the homepage's existing video
effect retains the reviewed suggestions described above. All thirteen editorial routes fit a
320 px browser viewport and retain the correct active section. The GPU slot schematic, Blog and
Business layouts, reading columns and benchmark tables were visually reviewed; wide tables scroll
inside their containers. The homepage and Blog were also inspected at 390 px.
Expandable specifications, combined benchmark filters, numeric sorting, empty results, reset and
the collapsed configuration summary were exercised. The email composer produced the expected
encoded destination and body without sending. Browser warnings and errors were empty.
All thirteen routes again passed the server-rendered metadata, heading, JSON-LD, canonical and
sitemap checks. All seven Blog story links retain their original destinations, and all 27 resolved
internal route/media targets returned HTTP 200. The five pinned catalogue JSON files remain
byte-identical to HEAD. These checks apply to the local preview; no deployment was performed.

The later Portal + Field Notes refinement passed check, lint, production build and the official
analyzer for all six changed Svelte components. Desktop and 320/390 px browser review covered the
new navigation, framed media, accent hierarchy and LychD section. All thirteen editorial routes
fit the 320 px viewport with their correct active section; filters, reset, the featured workflow
link and the encoded email draft were exercised. Browser warnings and errors were empty.
The final SSR audit confirmed unique metadata, one H1, valid JSON-LD, matching canonical/sitemap
URLs and development noindex on all thirteen routes. All seven Blog stories remain linked once;
all 28 resolved internal route/media targets responded HTTP 200, including the featured portal
poster. All five pinned catalogue JSON files are still byte-identical to HEAD. Work remains local.

The subsequent open technical grimoire revision passed project check, lint and production build,
with no actionable Svelte analyzer findings. The homepage's existing video-effect suggestions were
again checked against its playback calls. A temporary local production preview verified all fifteen
routes (homepage plus fourteen editorial pages), unique titles and descriptions, one H1 per page,
canonical/sitemap agreement, valid editorial JSON-LD, 78 resolved anchor links and 29 distinct
content-asset targets. Development-only `noindex` was absent from the production pages. Production
filtering and reset worked, with no browser warnings or errors on that path.

Desktop and 320/390 px review covered the actual-photo Build introduction, visible eleven-part
specification, diagrams, articles, Business offer, archived workflow downloads and all four mobile
chart layouts. The Build also passed 768/1024 px review; a connector-label overflow found at tablet
width was corrected. Anchor targets remain visible beneath the sticky chapter navigation. Named
table regions accept keyboard focus, show an outline and scroll with arrow keys. Empty filter
combinations, numeric ordering and reset were exercised. The email composer produced the expected
encoded destination and body without sending. The portrait hero played to its 6.04-second end
through native controls without a media error; the original homepage animation and blurred panel
were also checked.

Independent reviews checked the thermal sensor correction, link promises, three benchmark sources,
aggregate values and figure hashes. The downloadable workflow matches the public video's metadata
byte for byte; its video and replacement-frame hashes match, and its strings contain no detected
private paths or credentials. Original desktop figures and pinned catalogue JSON bytes are unchanged.
No hardware campaign or ComfyUI rerender was performed during this website revision. The temporary
production preview was stopped after verification; the ordinary local preview remains on port 5190.
Nothing was committed, pushed or deployed.

The later 9 November duplication cleanup consolidated navigation without removing detailed articles.
Build keeps all eleven components, both diagrams and the three intervention outcomes. The terminal
thumbnail was removed in that iteration, then restored at the very end of Build in the later modality-catalogue revision. Blog no longer repeats hardware specifications or benchmark
panels. Business leads with the offer and links to project examples. The P2P driver article delegates
its full TTFT comparison table to the benchmark study. The two old index routes now redirect.

Project check (zero errors and warnings), lint, production build and the official Svelte analyzer
passed for the final changed components. A local HTTP audit verified thirteen content routes with
unique titles and one H1 each, 57 distinct section targets, 15 linked downloadable assets and both
307 aliases. Desktop and 320 px browser review covered Build, Blog, Benchmarks and Business with
no document overflow; all eleven build rows remained visible rather than collapsed. The detailed
measurement data, figures and download files were not changed by this cleanup. Work remains local.

The later modality-catalogue revision keeps the existing study URLs and all thirteen scenario values.
The Build environment note and original desktop crop now sit at the end of the article. Svelte check
reported zero errors and warnings; lint, production build and the official analyzers passed.
Browser review covered all five categories, combined study/context filters, numeric ordering,
empty results, reset, URL reload and browser Back after hydration. Eight direct HTML responses
verified server-rendered category/filter states, a single heading and the canonical catalogue URL.
Build and the catalogue fit a 320 px viewport without document overflow; all eleven hardware rows
remain visible, and the desktop full-size link opens the original image. No data campaign or
publication was performed.

The 10 November expert review addressed three reader perspectives: inference engineering,
editorial navigation and a prospective consulting client. Project check reported zero errors and
warnings; lint, production build and the changed-component Svelte analyzers passed with no
actionable findings. The homepage retains the previously reviewed video-effect suggestions;
Business's event-handler references remain intentional for scrolling and focusing the brief.

Browser review covered the visible portal entry, early workflow summaries, cache filtering,
within-group numeric ordering, empty results/reset, URL reload and Back navigation. The P2P
comparison was checked at all three contexts against the existing figures and with keyboard
selection. The Business brief opened, scrolled and focused correctly; its encoded email was
inspected without sending. Homepage and changed editorial layouts fit 320 px; the P2P selectors
retain 44 px targets. Build still displays eleven component rows and ends with its environment.
Browser warnings and errors were empty. The local HTTP audit resolved thirteen content pages,
100 anchor targets and 27 linked assets without failures. No new hardware measurements, commits,
pushes or deployment were performed; the loopback preview remains on port 5190.

The subsequent 10 November conditions revision checked per-campaign power, transport, firmware
and cooling against the dated reports and first-boot receipt. Check (zero errors and warnings),
lint, production build and all six changed-component analyzers passed. Browser review verified the
three conditions blocks, all thirteen catalogue rows and the 320 px layout; wide result tables
remain contained in their scroll regions. Browser warnings and errors were empty. The HTTP audit
resolved 118 anchor targets and 27 assets across thirteen content pages without failures. Existing
measurement values, aggregate CSVs and figures are unchanged; the evidence manifest is revision 2.

The later 10 November identity and reading-order revision passed project check (zero errors and
warnings), lint, production build and the changed-component analyzers with no actionable findings.
Business retains its previously reviewed event-handler reference suggestions. Browser review
followed repad → ReBAR → P2P → Qwen, checked the numbered Blog, and verified Blog, ReBAR and Business
at 320 px without document overflow. The HTTP audit resolved 113 anchor targets and 27 assets;
all nine Article metadata records identify Zenith Runeblade. A focused rendered-text audit found
no remaining vendor-identity narrative or old author byline. Browser warnings and errors were empty.
Measurement values remain unchanged. This is still a local preview; no commit, push or deployment.

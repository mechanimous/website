<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
	import SlotLayout from '$lib/components/SlotLayout.svelte';
	import GpuTopology from '$lib/components/GpuTopology.svelte';
	import { workstationParts } from '$lib/editorial/build';
	const chapters = [
		{ id: 'hardware', label: 'Hardware' },
		{ id: 'topology', label: 'Layout & PCIe' },
		{ id: 'interventions', label: 'Tweaks & results' }
	];
</script>

<Seo
	title="Dual RTX 3090 build — hardware, tweaks and measured results"
	description="Inside the Mechanimous workstation: the complete dual RTX 3090 build, ASRock X870E Taichi slot layout, repair and P2P outcomes, and the benchmarks behind them."
	path="/build"
	image="/editorial/workstation.jpg"
	type="article"
	tags={['Hardware']}
/>

<article class="build-dossier">
	<header class="dossier-heading">
		<div class="folio-line">
			<p>Build / Dual RTX 3090</p>
			<span>Hardware record · by Zenith Runeblade</span>
		</div>
		<ArticleTags tags={['hardware']} />
		<div class="cover-spread">
			<div class="dossier-copy">
				<h1>Dual RTX 3090.<br /><em>Under the hood.</em></h1>
				<p class="opening">
					My everyday workstation for local language models, image generation and video. Two RTX
					3090s, each with 24 GB, and the changes that made them useful together.
				</p>
			</div>
			<figure class="machine-photo">
				<img
					src={asset('/editorial/workstation.jpg')}
					alt="Inside the actual workstation: the ASUS Strix RTX 3090 sits above the Zotac Trinity, below a tower CPU cooler, with three illuminated side fans."
					width="1000"
					height="764"
					fetchpriority="high"
				/>
				<figcaption>
					<span>The physical machine</span><span>ASUS Strix above · Zotac Trinity below</span>
				</figcaption>
			</figure>
		</div>
	</header>

	<dl class="machine-facts" aria-label="Workstation at a glance">
		<div>
			<dt>GPU memory</dt>
			<dd>2 × 24 <span>GB</span></dd>
		</div>
		<div>
			<dt>Processor</dt>
			<dd>9950X <span>16 cores</span></dd>
		</div>
		<div>
			<dt>System memory</dt>
			<dd>96 <span>GB DDR5</span></dd>
		</div>
		<div>
			<dt>GPU links under load</dt>
			<dd>Gen4 <span>×8 / ×8</span></dd>
		</div>
	</dl>

	<nav class="dossier-contents" aria-label="On this build page">
		<span>In this record</span>{#each chapters as chapter (chapter.id)}<a href={'#' + chapter.id}
				>{chapter.label}</a
			>{/each}
	</nav>

	<section class="chapter hardware-chapter" id="hardware" aria-labelledby="hardware-title">
		<div class="chapter-aside">
			<p class="margin-label">01 / Components</p>
			<h2 id="hardware-title">The full build.</h2>
			<p>
				The display uses the processor’s integrated graphics output. The two RTX cards are available
				for compute.
			</p>
		</div>
		<div class="hardware-content">
			<div class="table-wrap">
				<table class="hardware-table">
					<caption>Installed hardware</caption><thead
						><tr
							><th scope="col">Part</th><th scope="col">Component</th><th scope="col"
								>Configuration</th
							></tr
						></thead
					><tbody
						>{#each workstationParts as part (part.part)}<tr
								><th scope="row">{part.part}</th><td>{part.model}</td><td>{part.detail}</td></tr
							>{/each}</tbody
					>
				</table>
			</div>
			<p class="hardware-footnote">
				A 1550 W power-supply rating is capacity, not measured wall consumption. The GPU power-limit
				studies below report the limits and energy measurements they actually recorded.
			</p>
		</div>
	</section>

	<section class="chapter" id="topology" aria-labelledby="topology-title">
		<div class="chapter-heading">
			<p class="margin-label">02 / Topology</p>
			<h2 id="topology-title">Two paths to the CPU.<br /><em>One space between the cards.</em></h2>
		</div>
		<div class="topology-spread"><GpuTopology /><SlotLayout /></div>
		<p class="layout-note">
			The case has three side intake fans, three top exhaust fans and a smaller rear fan, with no
			bottom fans. The upper card’s temperatures prompted the repair and airflow work below.
		</p>
	</section>

	<section class="chapter" id="interventions" aria-labelledby="interventions-title">
		<div class="chapter-heading">
			<p class="margin-label">03 / Modifications</p>
			<h2 id="interventions-title">What changed. What improved.</h2>
		</div>
		<div class="intervention-list">
			<article class="intervention">
				<div class="intervention-title">
					<span class="record-type">Thermal repair</span>
					<h3>Repad &amp; repaste<br />of the upper Strix</h3>
					<p class="verdict observed">Observed improvement</p>
				</div>
				<div class="intervention-explanation">
					<p>
						Cracked thermal pads and a large hotspot-to-core gap made the upper card worth opening.
						The pads and thermal paste were replaced together.
					</p>
					<a href={resolve('/build/tweaks/rtx-3090-repad')}
						>Materials, repair history &amp; recorded readings <span aria-hidden="true">↗</span></a
					>
				</div>
				<dl class="result-note">
					<dt>Recorded hotspot</dt>
					<dd>103.4 → 91.5 <span>°C</span></dd>
					<dt>Recorded board power</dt>
					<dd class="small-value">~237 → ~279 W</dd>
					<dt class="evidence-label">Evidence</dt>
					<dd class="result-limit">
						Different conditions; no isolated gain assigned to pads or paste.
					</dd>
				</dl>
			</article>
			<article class="intervention">
				<div class="intervention-title">
					<span class="record-type">Driver &amp; transport</span>
					<h3>Enabling direct<br />GPU peer transfers</h3>
					<p class="verdict measured">Measured benefit</p>
				</div>
				<div class="intervention-explanation">
					<p>
						The model already ran across both GPUs, but transfers used a shared-memory fallback. A
						matched driver stack with a community patch enabled peer access over the existing PCIe
						path.
					</p>
					<div class="intervention-links">
						<a href={resolve('/build/tweaks/rtx-3090-p2p')}
							>The migration &amp; checks <span aria-hidden="true">↗</span></a
						><a href={resolve('/benchmarks/rtx-3090-p2p')}
							>The controlled benchmark <span aria-hidden="true">↗</span></a
						>
					</div>
				</div>
				<dl class="result-note">
					<dt>Cold prompt processing</dt>
					<dd>+7.9–9.3<span>%</span></dd>
					<dt>Comparison</dt>
					<dd class="small-value">P2P off → on → off</dd>
					<dt class="evidence-label">Evidence</dt>
					<dd class="result-limit">
						One Qwen profile, TP2, one sequence at a time. Not a universal model speedup.
					</dd>
				</dl>
			</article>
			<article class="intervention">
				<div class="intervention-title">
					<span class="record-type">Memory mapping</span>
					<h3>ReBAR and the<br />GPU memory window</h3>
					<p class="verdict unmeasured">No isolated speed gain measured</p>
				</div>
				<div class="intervention-explanation">
					<p>
						Each card exposed a 32 GiB BAR1 window while retaining 24 GiB of physical memory. This
						explains the mapping and why working peer transfers still needed a separate driver
						intervention.
					</p>
					<a href={resolve('/build/tweaks/rtx-3090-rebar')}
						>Understand ReBAR &amp; BAR1 <span aria-hidden="true">↗</span></a
					>
				</div>
				<dl class="result-note">
					<dt>Reported BAR1 aperture</dt>
					<dd>32 <span>GiB</span></dd>
					<dt>Physical memory per card</dt>
					<dd class="small-value">24 GB, unchanged</dd>
					<dt class="evidence-label">Evidence</dt>
					<dd class="result-limit">
						No isolated before/after throughput test. ReBAR and P2P are separate capabilities.
					</dd>
				</dl>
			</article>
		</div>
		<div class="related-studies" id="measurements">
			<h3>Cooling &amp; power studies</h3>
			<ul>
				<li>
					<a href={resolve('/benchmarks/rtx-3090-airflow')}>Responsive case airflow</a><span
						>About 3.6 °C lower mean upper-card hotspot at the same 250 W in the retained 64K
						requests; little change in speed.</span
					>
				</li>
				<li>
					<a href={resolve('/benchmarks/rtx-3090-power-limits')}>250–280 W per GPU</a><span
						>The extra 10 W from 270 to 280 W saved 1.45 seconds on the recorded 128K request.
						Compare the speed, energy and heat trade-off.</span
					>
				</li>
			</ul>
			<a class="all-measurements" href={resolve('/benchmarks')}
				>All measurements &amp; data <span aria-hidden="true">↗</span></a
			>
		</div>
	</section>
	<nav class="build-onward" id="made-here" aria-label="Made on this machine">
		<span>Made on this machine</span>
		<a href={resolve('/workflows/qwen-image-local')}
			>Qwen-Image stills <span aria-hidden="true">↗</span></a
		>
		<a href={resolve('/workflows/image-to-video-local')}
			>LTX animation &amp; workflow download <span aria-hidden="true">↗</span></a
		>
	</nav>
	<section class="environment-note" id="environment" aria-labelledby="environment-title">
		<div>
			<p class="margin-label">The software side</p>
			<h2 id="environment-title">What I run.</h2>
			<p class="environment-copy">
				openSUSE Tumbleweed is my everyday Linux environment, with KDE Plasma for the desktop and
				fish in the terminal. ComfyUI runs in Podman.
			</p>
		</div>
	</section>
</article>

<style>
	.folio-line {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		color: var(--gold);
		font: 0.65rem/1.5 var(--mono);
		text-transform: uppercase;
		letter-spacing: 0.09em;
	}
	.folio-line > span {
		color: var(--muted);
		text-transform: none;
		letter-spacing: 0;
	}
	.dossier-heading h1 {
		margin: 0 0 1.6rem;
		max-width: 17ch;
		font: 400 clamp(2.8rem, 4.7vw, 4.6rem)/1.06 var(--serif);
		letter-spacing: -0.04em;
	}
	.dossier-heading h1 em {
		font-weight: 400;
		color: var(--accent);
	}
	.opening {
		max-width: 58ch;
		color: var(--muted);
		font-size: clamp(1rem, 1.35vw, 1.15rem);
		line-height: 1.85;
	}
	.cover-spread {
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
		gap: clamp(2rem, 4vw, 3.5rem);
		margin-top: 1.8rem;
		align-items: start;
	}
	.dossier-copy {
		grid-column: 2;
		grid-row: 1;
		padding-top: 0.15rem;
	}
	.machine-photo {
		position: relative;
		grid-column: 1;
		grid-row: 1;
	}
	.machine-photo::before {
		content: '';
		position: absolute;
		top: -0.5rem;
		left: -0.5rem;
		width: 3rem;
		height: 3rem;
		border-top: 1px solid var(--gold);
		border-left: 1px solid var(--gold);
		pointer-events: none;
	}
	.machine-photo img {
		display: block;
		width: 100%;
		height: auto;
	}
	.machine-photo figcaption {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.4rem 1rem;
		margin-top: 0.75rem;
		font: 0.62rem/1.7 var(--mono);
	}
	.machine-photo figcaption > span:first-child {
		color: var(--gold);
	}
	.margin-label,
	.record-type {
		color: var(--gold);
		font: 0.65rem/1.7 var(--mono);
		letter-spacing: 0.07em;
		text-transform: uppercase;
	}
	.machine-facts {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin: 2.3rem 0 0;
		padding: 1.5rem 0;
		border-block: 1px solid var(--line);
	}
	.machine-facts > div {
		padding-inline: 1.3rem;
		border-left: 1px solid var(--line);
	}
	.machine-facts > div:first-child {
		padding-left: 0;
		border: 0;
	}
	.machine-facts dt {
		color: var(--muted);
		font: 0.65rem/1.6 var(--mono);
	}
	.machine-facts dd {
		margin: 0.6rem 0 0;
		color: var(--ink);
		font: 400 clamp(1.6rem, 3vw, 2.3rem)/1.2 var(--serif);
	}
	.machine-facts dd span {
		font: 0.73rem/1.6 var(--mono);
		color: var(--accent);
		white-space: nowrap;
	}
	.dossier-contents {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem 1.3rem;
		padding-block: 1.3rem;
		border-bottom: 1px solid var(--line);
		font-size: 0.77rem;
	}
	.dossier-contents > span {
		color: var(--gold);
		font: 0.64rem/1.9 var(--mono);
		margin-right: 0.3rem;
	}
	.dossier-contents a {
		text-decoration: none;
	}
	.dossier-contents a:hover {
		text-decoration: underline;
	}
	.chapter {
		margin-top: 5rem;
		scroll-margin-top: 7rem;
	}
	.chapter h2 {
		margin: 0.7rem 0 1.3rem;
		font: 400 clamp(2rem, 3.7vw, 3.5rem)/1.1 var(--serif);
		letter-spacing: -0.03em;
	}
	.chapter h2 em {
		color: var(--accent);
		font-weight: 400;
	}
	.chapter-heading {
		max-width: 54rem;
		margin-bottom: 2rem;
	}
	.chapter-heading > p:last-child,
	.chapter-aside > p:not(.margin-label) {
		color: var(--muted);
		font: 0.98rem/1.9 var(--sans);
		max-width: 67ch;
	}
	.hardware-chapter {
		display: grid;
		grid-template-columns: minmax(0, 0.65fr) minmax(0, 1.6fr);
		gap: clamp(2rem, 4vw, 4rem);
	}
	.hardware-chapter h2 {
		font-size: clamp(1.9rem, 2.8vw, 2.6rem);
	}
	.hardware-content {
		min-width: 0;
	}
	.hardware-table caption {
		padding-bottom: 1rem;
		color: var(--gold);
		text-align: left;
		font: 0.65rem/1.6 var(--mono);
	}
	.hardware-table {
		min-width: 33rem;
	}
	.hardware-table thead th {
		border-top: 1px solid var(--gold);
	}
	.hardware-table tbody th {
		width: 20%;
		color: var(--muted);
		font-size: 0.74rem;
	}
	.hardware-table td {
		font-size: 0.84rem;
	}
	.hardware-table td:last-child {
		color: var(--muted);
		font-size: 0.76rem;
	}
	.hardware-footnote {
		margin-top: 1.1rem;
		color: var(--muted);
		font-size: 0.77rem;
		line-height: 1.8;
	}
	.topology-spread {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: 3rem;
		border-top: 1px solid var(--line);
	}
	.topology-spread :global(.slot-layout) {
		border-top: 0;
		margin: 0;
		--rail-width: 4.4rem;
		--slot-pitch: 3.5rem;
	}
	.topology-spread :global(.slot-heading) {
		align-items: start;
		flex-direction: column;
		gap: 0.7rem;
	}
	.topology-spread :global(.slot-link-note) {
		text-align: left;
	}
	.topology-spread :global(.slot-view) {
		grid-template-columns: 1.7rem var(--rail-width) minmax(0, 1fr) 6.8rem;
	}
	.topology-spread :global(.connector-spacing) {
		margin-left: 0.9rem;
		padding-left: 0;
	}
	.topology-spread :global(.connector-spacing > div) {
		left: 0.6rem;
	}
	.intervention {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.25fr) minmax(0, 0.7fr);
		gap: 2.4rem;
		padding: 2.4rem 0;
		border-top: 1px solid var(--line);
	}
	.intervention h3 {
		margin: 0.65rem 0 1.1rem;
		font: 400 clamp(1.5rem, 2.4vw, 2rem)/1.2 var(--serif);
		letter-spacing: -0.02em;
	}
	.verdict {
		padding-left: 0.65rem;
		border-left: 2px solid currentColor;
		font: 0.65rem/1.7 var(--mono);
	}
	.observed {
		color: var(--gold);
	}
	.measured {
		color: var(--accent);
	}
	.unmeasured {
		color: var(--muted);
	}
	.intervention-explanation p {
		color: var(--muted);
		font: 0.88rem/1.9 var(--sans);
	}
	.intervention-explanation a {
		display: inline-block;
		margin-top: 1rem;
		font: 0.77rem/1.6 var(--sans);
	}
	.intervention-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1rem;
	}
	.result-note {
		padding-left: 1.4rem;
		border-left: 1px solid var(--line);
		margin: 0;
	}
	.result-note dt {
		color: var(--muted);
		font: 0.62rem/1.65 var(--mono);
	}
	.result-note dd {
		margin: 0.55rem 0 1rem;
		color: var(--ink);
		font: 400 1.75rem/1.2 var(--serif);
	}
	.result-note dd span {
		font: 0.7rem/1.3 var(--mono);
	}
	.result-note .small-value {
		font: 0.85rem/1.7 var(--mono);
		color: var(--accent);
	}
	.result-note .evidence-label {
		padding-top: 0.6rem;
		border-top: 1px solid var(--line);
	}
	.result-note .result-limit {
		color: var(--muted);
		font: 0.75rem/1.8 var(--sans);
	}
	@media (max-width: 62rem) {
		.cover-spread {
			gap: 2rem;
		}
		.intervention {
			grid-template-columns: 0.8fr 1.2fr;
			gap: 1.6rem;
		}
		.result-note {
			grid-column: 2;
		}
		.hardware-chapter {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
		.chapter-aside {
			max-width: 65ch;
		}
		.topology-spread {
			gap: 2rem;
		}
	}
	@media (max-width: 48rem) {
		.cover-spread,
		.topology-spread {
			grid-template-columns: 1fr;
		}
		.dossier-copy,
		.machine-photo {
			grid-column: auto;
			grid-row: auto;
		}
		.machine-facts {
			grid-template-columns: 1fr 1fr;
			gap: 1.5rem 0;
		}
		.machine-facts > div:nth-child(3) {
			padding-left: 0;
			border: 0;
		}
		.folio-line > span {
			display: none;
		}
		.chapter {
			margin-top: 3.5rem;
		}
		.topology-spread :global(.slot-layout) {
			border-top: 1px solid var(--line);
		}
	}
	@media (max-width: 36rem) {
		.hardware-table {
			min-width: 0;
		}
		.hardware-table thead {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
		.hardware-table tbody tr {
			display: grid;
			grid-template-columns: 1fr;
			padding-block: 1rem;
			border-top: 1px solid var(--line);
		}
		.hardware-table tbody th,
		.hardware-table td {
			width: auto;
			padding: 0;
			border: 0;
		}
		.hardware-table tbody th {
			color: var(--gold);
			font: 0.64rem/1.7 var(--mono);
		}
		.hardware-table td {
			margin-top: 0.35rem;
			font-size: 0.95rem;
		}
		.dossier-heading h1 {
			font-size: clamp(2.7rem, 10vw, 3.8rem);
		}
		.intervention {
			grid-template-columns: 1fr;
			gap: 1.3rem;
		}
		.result-note {
			grid-column: 1;
		}
		.intervention h3 {
			margin-bottom: 0.7rem;
		}
		.machine-facts dd {
			font-size: 1.65rem;
		}
		.machine-facts dd span {
			display: block;
			margin-top: 0.3rem;
		}
		.topology-spread :global(.slot-view) {
			grid-template-columns: 1.4rem 3.2rem minmax(0, 1fr);
		}
		.topology-spread :global(.connector-spacing) {
			display: none;
		}
		.topology-spread :global(.mobile-spacing) {
			display: inline;
		}
	}

	.layout-note {
		max-width: 78ch;
		margin-top: 1.5rem;
		color: var(--muted);
		font: 0.88rem/1.85 var(--sans);
	}
	.related-studies {
		padding-block: 1.5rem;
		border-block: 1px solid var(--line);
		scroll-margin-top: 7rem;
	}
	.related-studies h3 {
		font: 400 1.6rem/1.3 var(--serif);
	}
	.related-studies ul {
		list-style: none;
		padding: 0;
		margin: 1.4rem 0;
	}
	.related-studies li {
		display: grid;
		grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.3fr);
		gap: 1rem 3rem;
		margin-top: 1rem;
		font: 0.86rem/1.8 var(--sans);
	}
	.related-studies li > span {
		color: var(--muted);
		max-width: 72ch;
	}
	.all-measurements {
		display: inline-block;
		padding-block: 0.5rem;
		font: 0.74rem/1.6 var(--mono);
	}
	.build-onward {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem 1.5rem;
		margin-top: 2rem;
		font: 0.78rem/1.7 var(--sans);
		scroll-margin-top: 7rem;
	}
	.build-onward > span {
		color: var(--gold);
		font-family: var(--mono);
	}
	.environment-note {
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid var(--line);
		scroll-margin-top: 7rem;
	}
	.environment-note h2 {
		margin-top: 0.6rem;
		font: 400 1.8rem/1.3 var(--serif);
	}
	.environment-copy {
		max-width: 56ch;
		margin-top: 0.9rem;
		color: var(--muted);
		font: 0.9rem/1.85 var(--sans);
	}
	@media (max-width: 48rem) {
		.related-studies li {
			grid-template-columns: 1fr;
			gap: 0.35rem;
		}
	}
</style>

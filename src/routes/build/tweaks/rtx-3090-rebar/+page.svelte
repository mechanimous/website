<svelte:options runes={true} />

<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
</script>

<Seo
	title="RTX 3090 ReBAR: the memory window before the P2P unlock"
	description="What a 32 GiB BAR1 window means on a 24 GiB RTX 3090, how I checked the recorded state, and why the later P2P driver change needed its own validation and benchmark."
	path="/build/tweaks/rtx-3090-rebar"
	image="/editorial/workstation.jpg"
	type="article"
	tags={['Hardware', 'Tweaks']}
/>

<article class="tweak-story">
	<nav class="story-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/build')}>Build</a><span aria-hidden="true">/</span><a
			href={resolve('/build#interventions')}>Tweaks & repairs</a
		><span aria-hidden="true">/</span><span aria-current="page">ReBAR &amp; the peer path</span>
	</nav>

	<header class="story-heading">
		<p class="eyebrow">Build note / ReBAR &amp; BAR1</p>
		<h1 class="page-title">32 GiB mapped.<br />24 GiB installed.</h1>
		<p class="lede">
			Both RTX 3090s exposed a 32 GiB BAR1 window, with 24 GiB of physical memory on each card. That
			established the memory mapping needed by the chosen P2P patch. Getting the GPUs to actually
			transfer data between one another was the next step.
		</p>
		<div class="meta-line">
			<span>By Zenith Runeblade</span><time datetime="2026-09-05">Snapshot: 5 September 2026</time
			><span>Historical setup record</span>
		</div>
		<ArticleTags tags={['hardware', 'tweaks']} />
		<aside class="story-verdict" aria-label="Recorded ReBAR result">
			<span class="verdict-label">Recorded mapping</span>
			<strong>32 <small>GiB BAR1</small></strong>
			<p>On each 24 GiB card. A larger address window, not additional memory.</p>
			<span class="verdict-boundary">No separate ReBAR performance gain measured</span>
			<a href="#p2p-heading">How this connects to P2P ↓</a>
		</aside>
	</header>

	<div class="story-layout">
		<nav class="story-contents" aria-label="In this field note">
			<p>In this field note</p>
			<a href="#window-heading">What BAR1 means</a>
			<a href="#p2p-heading">Mapping is not peer access</a>
			<a href="#decision-heading">What to check next</a>
			<a href="#source-heading">Evidence & references</a>
			<a href={resolve('/build')}>The complete build ↗</a>
		</nav>
		<div class="story-body">
			<section class="article-section" aria-labelledby="window-heading">
				<p class="section-kicker">01 / Understand the mapping</p>
				<h2 class="section-heading" id="window-heading">
					Memory capacity and an address window are different things.
				</h2>
				<div class="prose">
					<p>
						BAR1 is an address window through which GPU memory can be mapped. Resizable BAR allows
						that window to be larger. On this build, the recorded 32 GiB window was large enough to
						cover each card’s 24 GiB of memory. The extra address space did not add memory chips or
						usable VRAM.
					</p>
					<p>
						For a dual-GPU setup, check the reported window on each card. Adding the two numbers
						together would not describe a shared memory pool. The application still needs to place
						work across the two devices, and the driver still needs to support the chosen transfer
						path.
					</p>
				</div>
				<dl class="layer-facts" aria-label="Three different observations from 5 September 2026">
					<div>
						<dt>Memory on each card</dt>
						<dd>24 GiB<span>Physical VRAM capacity</span></dd>
					</div>
					<div>
						<dt>Reported BAR1 window</dt>
						<dd>32 GiB<span>Address mapping, not extra VRAM</span></dd>
					</div>
					<div>
						<dt>CUDA peer access</dt>
						<dd>Unavailable<span>False in both directions at this snapshot</span></dd>
					</div>
				</dl>
			</section>

			<section class="article-section" aria-labelledby="p2p-heading">
				<p class="section-kicker">02 / Verify the next layer</p>
				<h2 class="section-heading" id="p2p-heading">A large BAR did not prove the peer path.</h2>
				<div class="prose">
					<p>
						On 5 September, the GPUs already had those large BAR1 windows and Gen4 ×8 links under
						load. CUDA peer-access checks still returned false in both directions on the recorded
						proprietary 580 driver. The model used NCCL’s shared-memory fallback.
					</p>
					<p>
						The later <a href={resolve('/build/tweaks/rtx-3090-p2p')}>P2P migration</a> changed the driver
						stack to a matching open module and community patch. The existing VBIOS stayed in place. After
						the migration, direct peer-data checks passed and the application’s logs showed P2P/IPC transport.
					</p>
					<p>
						A sufficiently large BAR1 window was a prerequisite of that patch. Successful data
						checks in both directions established that peer transfers worked; the model logs then
						established that the workload actually used them. Those checks answer different
						questions from reading the BAR1 size.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="decision-heading">
				<p class="section-kicker">03 / Make the result useful</p>
				<h2 class="section-heading" id="decision-heading">
					Inspect the mapping before changing firmware.
				</h2>
				<div class="prose">
					<p>
						Start by recording the physical VRAM, BAR1 window and driver version for each card. Then
						check peer-access support and transferred data in both directions. For an NCCL-based
						workload, inspect its selected transport as well: a capable driver does not override an
						application configured to disable P2P.
					</p>
					<p>
						The archive has no isolated before-and-after ReBAR throughput test. The
						<a href={resolve('/benchmarks/rtx-3090-p2p')}>measured P2P improvement</a> came from an off
						→ on → off transport comparison at 250 W per GPU, with the same patched driver and firmware
						in every arm. Its gains belong to that comparison.
					</p>
					<p>
						If a card needs a ReBAR firmware update, NVIDIA’s <a
							href="https://nvidia.custhelp.com/app/answers/detail/a_id/5165"
							>ReBAR firmware guidance</a
						> directs the reader to the card manufacturer. This article records the state of my machine;
						the next article covers the driver change and validation that followed.
					</p>
				</div>
			</section>

			<section class="article-section source-note" aria-labelledby="source-heading">
				<p class="section-kicker">About this record</p>
				<h2 class="section-heading" id="source-heading">What the archive supports.</h2>
				<div class="prose">
					<p>
						Based on the 5 September 2026 topology snapshot and the completed 8–10 September P2P
						migration record. These document the mapping and transfer states at those dates. The
						linked benchmark retains the measured results and their test conditions.
					</p>
				</div>
				<div class="evidence-links">
					<a href={resolve('/build')}
						>Physical cards and slot layout <span
							>The two GPUs and their CPU-connected PCIe links</span
						></a
					>
					<a href={resolve('/build/tweaks/rtx-3090-p2p')}
						>The separate driver intervention <span>How peer access was enabled and checked</span
						></a
					>
					<a href={resolve('/benchmarks/rtx-3090-p2p')}
						>The P2P performance comparison <span>250 W per GPU; unchanged driver and firmware</span
						></a
					>
					<a href="https://nvidia.custhelp.com/app/answers/detail/a_id/5165"
						>NVIDIA ReBAR firmware guidance <span
							>Where to find the card manufacturer’s update instructions</span
						></a
					>
				</div>
			</section>
		</div>
	</div>

	<div class="related-strip">
		<a href={resolve('/build/tweaks/rtx-3090-repad')}>← Pads, paste &amp; temperatures</a><a
			href={resolve('/build/tweaks/rtx-3090-p2p')}>Next: enabling GPU peer transfers →</a
		>
	</div>
</article>

<style>
	.layer-facts {
		margin: 2rem 0 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}
	.layer-facts > div {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
		gap: 1rem;
		padding: 1.1rem 0;
		border-bottom: 1px solid var(--line);
	}
	.layer-facts dt {
		color: var(--muted);
		font-size: 0.82rem;
		align-self: center;
	}
	.layer-facts dd {
		font: 400 1.6rem/1.2 var(--serif);
		margin: 0;
	}
	.layer-facts dd span {
		display: block;
		font: 0.73rem/1.6 var(--sans);
		color: var(--muted);
		margin-top: 0.4rem;
	}
	.source-note {
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}
	@media (max-width: 480px) {
		.layer-facts > div {
			grid-template-columns: 1fr;
			gap: 0.5rem;
		}
	}
</style>

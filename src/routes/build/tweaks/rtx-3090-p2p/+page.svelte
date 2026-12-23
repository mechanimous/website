<svelte:options runes={true} />

<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
</script>

<Seo
	title="Enabling P2P on my dual RTX 3090 workstation"
	description="The historical driver migration behind my RTX 3090 P2P experiment: matched open modules, actual peer-data checks, NCCL transport verification and the limits of the result."
	path="/build/tweaks/rtx-3090-p2p"
	image="/editorial/workstation.jpg"
	type="article"
	tags={['Research', 'Hardware', 'Tweaks']}
/>

<article class="tweak-story">
	<nav class="story-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/build')}>Build</a><span aria-hidden="true">/</span><a
			href={resolve('/build#interventions')}>Tweaks & repairs</a
		><span aria-hidden="true">/</span><span aria-current="page">GPU peer transfers</span>
	</nav>

	<header class="story-heading">
		<p class="eyebrow">Driver experiment / Dual RTX 3090</p>
		<h1 class="page-title">A faster path<br />between two 3090s.</h1>
		<p class="lede">
			Enabling peer transfers cut the wait on long, uncached prompts in my two-GPU Qwen setup.
			Getting there required a matched driver stack, correct-data checks and a controlled off → on →
			off comparison.
		</p>
		<div class="meta-line">
			<span>By Zenith Runeblade</span><span>Migration: 8–10 September 2026</span><span
				>Historical setup record</span
			>
		</div>
		<ArticleTags tags={['research', 'hardware', 'tweaks']} />
		<aside class="story-verdict" aria-label="Measured P2P outcome">
			<span class="verdict-label">Measured cold prefill</span>
			<strong>+7.9–9.3<small>%</small></strong>
			<p>Faster processing of new input in the tested 8K, 32K and 64K cases.</p>
			<span class="verdict-boundary">Qwen TP2 / MTP3 / one active sequence · 250 W per GPU</span>
			<a href={resolve('/benchmarks/rtx-3090-p2p')}>Open the controlled study ↗</a>
		</aside>
	</header>

	<div class="story-layout">
		<nav class="story-contents" aria-label="In this field note">
			<p>In this field note</p>
			<a href="#starting-heading">Why peer access matters</a>
			<a href="#migration-heading">The stack I changed</a>
			<a href="#verification-heading">Prove it in layers</a>
			<a href="#result-heading">What the gain buys</a>
			<a href="#decision-heading">When it is worth it</a>
			<a href="#source-heading">Evidence & downloads</a>
			<a href={resolve('/build')}>The complete build ↗</a>
		</nav>
		<div class="story-body">
			<section class="article-section" aria-labelledby="starting-heading">
				<p class="section-kicker">01 / The starting point</p>
				<h2 class="section-heading" id="starting-heading">
					Two GPUs did not guarantee a peer path.
				</h2>
				<div class="prose">
					<p>
						On 5 September, both RTX 3090s ran at PCIe Gen4 ×8 under load. Their connection crossed
						the CPU’s PCIe host bridge, reported as PHB. Each card also exposed a 32 GiB BAR1
						window. Nevertheless, CUDA peer-access checks returned false in both directions on the
						then-recorded NVIDIA 580 stack.
					</p>
					<p>
						The model could still run across the pair. Its NCCL communication used a shared-memory
						fallback, and the launch explicitly disabled NCCL P2P. A working two-GPU model was
						therefore not evidence of working peer transfers.
					</p>
					<p>
						P2P gives one GPU access to the other GPU’s memory through a supported path. It does not
						add VRAM, create an NVLink connection or automatically turn two 24 GB cards into one 48
						GB device. <a href={resolve('/build/tweaks/rtx-3090-rebar')}
							>ReBAR and BAR1 describe a different layer</a
						>.
					</p>
				</div>
			</section>

			<figure class="transport-map">
				<div>
					<span class="transport-label">P2P off</span><span>GPU A</span><b aria-hidden="true">↔</b
					><span>Host-memory staging</span><b aria-hidden="true">↔</b><span>GPU B</span>
				</div>
				<div>
					<span class="transport-label">P2P on</span><span>GPU A</span><b aria-hidden="true">↔</b
					><span>PCIe peer access</span><b aria-hidden="true">↔</b><span>GPU B</span>
				</div>
				<figcaption>
					A logical transport comparison. Both paths use the same physical Gen4 ×8 links through the
					CPU host bridge. Direct peer access does not mean a new cable or a changed slot layout.
				</figcaption>
			</figure>

			<section class="article-section" aria-labelledby="migration-heading">
				<p class="section-kicker">02 / What changed</p>
				<h2 class="section-heading" id="migration-heading">A matched stack, not a magic toggle.</h2>
				<div class="prose">
					<p>
						The migration replaced proprietary NVIDIA 580.159.03 with open 610.57.04 modules
						carrying the community aikitoria P2P patch. The selected source was the dated <code
							>610.57.04-p2p-v3</code
						> branch at a pinned commit. Host libraries and GSP firmware matched the new driver version.
					</p>
					<p>
						The existing Linux kernel, 7.1.8-1-default, stayed in place. The modules were built
						explicitly for that kernel and packaged with their DKMS configuration. GSP changed from
						disabled to active. No VBIOS was flashed as part of this migration, and the cards stayed
						in the same slots.
					</p>
					<p>
						A rollback package and boot-file backups were prepared before the change. Their contents
						were checked; a successful restoration boot was not demonstrated by that preparation
						alone.
					</p>
					<p>
						The installation did not complete in one clean pass. A package transaction changed the
						installed files but returned an error, leaving a partial state to inspect. The
						continuation verified what had actually changed, completed the module build and boot
						artifacts, and only then reached the manual reboot. Re-running the whole transaction
						blindly would not have described the work that remained.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="verification-heading">
				<p class="section-kicker">03 / How it was verified</p>
				<h2 class="section-heading" id="verification-heading">
					Support, correct data, actual use.
				</h2>
				<ol class="verification-chain">
					<li>
						<span class="step-number" aria-hidden="true">01</span>
						<div>
							<h3>The new stack booted.</h3>
							<p>
								The recorded boot had the open 610 driver and matching GSP firmware on both cards.
								Peer read/write support was reported in both directions. That was the beginning of
								verification.
							</p>
						</div>
					</li>
					<li>
						<span class="step-number" aria-hidden="true">02</span>
						<div>
							<h3>The transferred data was checked.</h3>
							<p>
								All 162 direct peer correctness cases passed across both directions, multiple sizes
								and three transfer methods. Nine two-process NCCL runs also completed. A successful
								support query alone would not have established those results.
							</p>
						</div>
					</li>
					<li>
						<span class="step-number" aria-hidden="true">03</span>
						<div>
							<h3>The model used the intended transport.</h3>
							<p>
								NCCL logs showed SHM/direct with P2P disabled and P2P/IPC with it enabled. This
								separated host capability from the application’s actual choice.
							</p>
						</div>
					</li>
					<li>
						<span class="step-number" aria-hidden="true">04</span>
						<div>
							<h3>Performance was compared on the same stack.</h3>
							<p>
								The off → on → off model campaign kept the new driver, kernel, model and 250 W
								per-GPU limits fixed. It completed 318 requests, with 77 matched primary triplets.
								Comparing the old 580 setup directly with the new 610 setup would mix several
								changes together.
							</p>
						</div>
					</li>
				</ol>
			</section>

			<section class="article-section" aria-labelledby="result-heading">
				<p class="section-kicker">04 / What it changed in practice</p>
				<h2 class="section-heading" id="result-heading">
					The clearest win came before the first token.
				</h2>
				<div class="prose">
					<p>
						At cold 64K, P2P brought median time to first token to 47.40 seconds, against 51.00 and
						51.27 seconds in the controls: roughly 3.6–3.9 seconds less waiting. Decode gains were
						smaller and accompanied by control drift. Prompt processing, generation, cache reuse and
						queueing contribute differently to the wait a person experiences.
					</p>
					<p>
						This campaign measured one active sequence, with the model split across both cards using
						TP2. It did not test concurrent serving, other quantizations or custom all-reduce. The
						benchmark study contains the full comparison, precision settings and methodology.
					</p>
				</div>
				<a class="button study-link" href={resolve('/benchmarks/rtx-3090-p2p')}
					>Read the full P2P benchmark <span aria-hidden="true">↗</span></a
				>
			</section>

			<section class="article-section" aria-labelledby="remaining-heading">
				<p class="section-kicker">05 / What remained at campaign close</p>
				<h2 class="section-heading" id="remaining-heading">
					A passing experiment was not the whole handover.
				</h2>
				<div class="prose">
					<p>
						The source report still lacked the kernel-log review covering the complete load window.
						Successful peer and model tests did not establish the absence of Xid events or close the
						stability assessment.
					</p>
					<p>
						The chosen production model profile had not yet been deployed when the campaign closed.
						Test containers were stopped, and the original stopped container still had P2P disabled
						in its configuration. Installing the driver had not silently changed that application
						setting.
					</p>
					<p>
						Driver and kernel maintenance also remained separate work. A module built and tested for
						one kernel is not evidence that a later kernel boots it correctly. These dated versions
						document the experiment; they are not a recommendation to install that exact stack
						today.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="decision-heading">
				<p class="section-kicker">The practical decision</p>
				<h2 class="section-heading" id="decision-heading">
					Useful for shared work, with a maintenance cost.
				</h2>
				<div class="prose">
					<p>
						I would investigate this path for a model already split across two GPUs, especially when
						long uncached inputs make up a meaningful part of the waiting time. Two independent
						one-card jobs do not establish the same need. Neither does a short chat benchmark that
						mostly measures decode.
					</p>
					<p>
						The price of this improvement was responsibility for a community-patched kernel module
						and its matching userspace and firmware. Updating a kernel, rebuilding the module,
						booting it, exposing devices through CDI and checking actual application transport are
						separate steps.
					</p>
					<p>
						For my recorded workload the prefill gain was real enough to choose the P2P profile. The
						transferable decision is to compare the saved waiting time with the maintenance it adds.
					</p>
				</div>
			</section>

			<aside class="note article-section">
				<strong>What “unlocked” means here</strong>
				<p>
					A community-patched driver enabled peer transfers on this recorded hardware and software
					combination, and the measured application used them. That is a narrower, more useful claim
					than saying every RTX 3090, driver version or two-GPU workload supports the same path.
				</p>
			</aside>

			<section class="article-section source-note" aria-labelledby="source-heading">
				<p class="section-kicker">About this record</p>
				<h2 class="section-heading" id="source-heading">
					Migration story here. Measurement detail there.
				</h2>
				<div class="prose">
					<p>
						Based on the 8–10 September 2026 migration summary, the earlier topology snapshot and
						the dated P2P campaign report. Configuration and open checks are recorded as they stood
						at campaign close.
					</p>
				</div>
				<div class="evidence-links">
					<a href={resolve('/benchmarks/rtx-3090-p2p')}
						>Controlled model study <span>Results, configuration, drift and limits</span></a
					>
					<a href={asset('/editorial/benchmarks/rtx-3090-p2p.csv')} download
						>Download the public result extract <span
							>Aggregate CSV, not the private raw archive</span
						></a
					>
					<a
						href="https://github.com/aikitoria/open-gpu-kernel-modules/tree/461d638b7a91f73702001e343ec91b275a43ec35"
						>Driver source used in this migration <span>Pinned historical community revision</span
						></a
					>
					<a href={resolve('/build')}
						>The machine and its physical PCIe layout <span>Same two GPUs and host-bridge path</span
						></a
					>
				</div>
			</section>
		</div>
	</div>

	<div class="related-strip">
		<a href={resolve('/build/tweaks/rtx-3090-rebar')}>← ReBAR &amp; the memory window</a><a
			href={resolve('/workflows/qwen-image-local')}>Next: creating images on one RTX 3090 →</a
		>
	</div>
</article>

<style>
	.verification-chain {
		list-style: none;
		padding: 0;
		margin: 1.7rem 0 0;
	}
	.verification-chain li {
		display: grid;
		grid-template-columns: 2.2rem minmax(0, 1fr);
		gap: 1rem;
		padding: 1.2rem 0;
		border-top: 1px solid var(--line);
	}
	.step-number {
		color: var(--accent);
		font: 0.72rem/1.8 var(--mono);
	}
	.verification-chain h3 {
		font: 500 1rem/1.5 var(--sans);
		margin: 0 0 0.5rem;
	}
	.verification-chain p {
		color: var(--muted);
		font-size: 0.93rem;
		line-height: 1.75;
	}
	.study-link {
		margin-top: 1.6rem;
	}
	.note p {
		margin-top: 0.65rem;
	}
	.source-note {
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}
</style>

<svelte:options runes={true} />

<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
	import { repairObservations } from '$lib/editorial/build';
</script>

<Seo
	title="RTX 3090 Strix repad and repaste: the repair record"
	description="Why I replaced the pads and paste on my upper RTX 3090, what the post-repair measurements showed, and why temperatures still depended on power and case airflow."
	path="/build/tweaks/rtx-3090-repad"
	image="/editorial/workstation.jpg"
	type="article"
	tags={['Hardware', 'Tweaks']}
/>

<article class="tweak-story">
	<nav class="story-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/build')}>Build</a><span aria-hidden="true">/</span>
		<a href={resolve('/build#interventions')}>Tweaks & repairs</a><span aria-hidden="true">/</span>
		<span aria-current="page">Repad & repaste</span>
	</nav>

	<header class="story-heading">
		<p class="eyebrow">Repair record / ASUS ROG Strix RTX 3090</p>
		<h1 class="page-title">Repairing the<br />upper RTX 3090.</h1>
		<p class="lede">
			Cracked pads, a 103.4 °C hotspot and loud fans made this a repair worth doing. New pads and
			paste brought narrower temperature gaps under a higher-power workload. They did not make the
			upper card quiet, or turn this into a controlled material comparison.
		</p>
		<div class="meta-line">
			<span>By Zenith Runeblade</span><time datetime="2026-08-27">Repaired 27 August 2026</time
			><span>Historical setup record</span>
		</div>
		<ArticleTags tags={['hardware', 'tweaks']} />
		<aside class="story-verdict" aria-label="Repair outcome">
			<span class="verdict-label">Observed outcome</span>
			<strong>33.3 → 13.5 <small>°C</small></strong>
			<p>Hotspot minus core, before and after the combined repair.</p>
			<span class="verdict-boundary">Different power conditions · one repaired card</span>
			<a href="#verification-heading">Read the measurements ↓</a>
		</aside>
	</header>

	<div class="story-layout">
		<nav class="story-contents" aria-label="In this field note">
			<p>In this field note</p>
			<a href="#problem-heading">The symptom</a>
			<a href="#changed-heading">The intervention</a>
			<a href="#verification-heading">Read the result</a>
			<a href="#decision-heading">Is it worth opening?</a>
			<a href="#source-heading">Evidence & next steps</a>
			<a href={resolve('/build')}>The complete build ↗</a>
		</nav>
		<div class="story-body">
			<section class="article-section" aria-labelledby="problem-heading">
				<p class="section-kicker">01 / What was wrong</p>
				<h2 class="section-heading" id="problem-heading">
					Core temperature was only part of the picture.
				</h2>
				<div class="prose">
					<p>
						The physical ASUS Strix sits above the Zotac Trinity in this workstation. Before the
						repair, a diagnostic snapshot recorded a 70.1 °C core, a 103.4 °C hotspot and 96.4 °C on
						the LACT “VRAM” channel. The fans were already reporting roughly 93–94%. A
						reasonable-looking core reading was hiding much larger temperature differences elsewhere
						on the card.
					</p>
					<p>
						The reported VRAM-to-core gap was 26.3 °C; hotspot-to-core was 33.3 °C. The lower card
						showed much smaller gaps in the comparison. That made the thermal interfaces worth
						investigating, although the two boards, coolers and positions were not identical
						laboratory controls.
					</p>
					<p>
						I had previously opened the Strix to replace a wobbling fan. The pads were visibly
						cracked. Together with the temperature behavior, that was enough reason to service both
						the memory pads and the paste on the GPU die.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="changed-heading">
				<p class="section-kicker">02 / What I changed</p>
				<h2 class="section-heading" id="changed-heading">Pads and paste, in one intervention.</h2>
				<div class="prose">
					<p>
						On 27 August, I replaced the pads with Arctic TP-3 and Thermal Grizzly Minus Pad 8, and
						used Arctic MX-4 on the die. The pad replacement and repaste happened together. This
						record cannot separate how much of the improvement came from each material or from
						reassembly and contact pressure.
					</p>
					<p>
						The pad map was a starting point assembled from community references, not an ASUS
						service specification. One strip measured 9 mm wide on my card where the reference said
						8 mm; another position had conflicting 1.0 versus 1.5 mm recommendations. Those details
						made physical inspection more useful than copying a shopping list.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="verification-heading">
				<p class="section-kicker">03 / How I checked it</p>
				<h2 class="section-heading" id="verification-heading">
					Read the temperatures with the workload.
				</h2>
				<div class="prose">
					<p>
						The post-repair check ran about two hours after reassembly: 15 minutes of a decode-bound
						Qwen3.8-27B workload in vLLM, split across both GPUs with tensor parallelism 2. The
						reported temperatures average the final five minutes. The lower card supplied an in-case
						reference during the same run.
					</p>
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus lets readers scroll the comparison horizontally.) -->
				<div
					class="table-wrap repair-table"
					tabindex="0"
					role="region"
					aria-label="Repair temperature observations, scroll horizontally"
				>
					<table>
						<caption>Recorded observations before and after the combined repair</caption>
						<thead
							><tr
								><th scope="col">Measurement</th><th scope="col">Before</th><th scope="col"
									>After</th
								></tr
							></thead
						>
						<tbody
							>{#each repairObservations as observation (observation.metric)}<tr
									><th scope="row">{observation.metric}</th><td>{observation.before}</td><td
										>{observation.after}</td
									></tr
								>{/each}</tbody
						>
					</table>
				</div>
				<div class="note repair-caveat">
					<strong>The power was different.</strong> The earlier diagnostic snapshot used about 237 W;
					other pre-repair sustained readings were around 210–222 W. The post-repair card drew about 279
					W. These are useful repair observations, not an equal-power before/after benchmark.
				</div>
				<div class="prose repair-reading">
					<p>
						The narrower gaps were the encouraging result. During the post-repair run, the lower
						GPU’s reported VRAM-to-core and hotspot-to-core gaps were 6.1 °C and 13.1 °C, close to
						the repaired Strix’s 6.5 °C and 13.5 °C. That is consistent with a useful combined
						repair in this setup. It does not isolate contact resistance, prove one pad brand
						superior, or separate pads from paste, mounting pressure and the changed operating
						conditions.
					</p>
				</div>
			</section>

			<section class="article-section sensor-note" aria-labelledby="sensor-heading">
				<p class="section-kicker">A correction that matters</p>
				<h2 class="section-heading" id="sensor-heading">
					Keep the channel name attached to the number.
				</h2>
				<div class="prose">
					<p>
						The original repair notes called the LACT “VRAM” reading memory junction. A later 10
						September audit did not establish the physical location, independence or calibration of
						that channel. The archived temperatures stay intact; the stronger sensor claim does not.
					</p>
					<p>
						The reported hotspot and VRAM channels were closely correlated in later observations.
						Two displayed numbers therefore do not establish two independent measures of memory
						health. Their gaps remain useful observations alongside the visible pad damage,
						workload, power and fan behavior. They cannot by themselves prove which thermal
						interface was at fault.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="remaining-heading">
				<p class="section-kicker">04 / What remained</p>
				<h2 class="section-heading" id="remaining-heading">
					A repair did not make the upper slot cool.
				</h2>
				<div class="prose">
					<p>
						The Strix still averaged 91.5 °C at the hotspot and 84.5 °C on the LACT “VRAM” channel.
						Its fan readback was about 2,749 RPM at 92%. The hoped-for quiet result around 1,000 RPM
						did not materialize.
					</p>
					<p>
						The upper card ran warmer than the lower one while drawing close to its 280 W limit. Its
						position above another working GPU made case airflow and spacing the next things to
						investigate. The temperature gaps were useful clues; they were not a direct measurement
						of intake-air temperature.
					</p>
					<p>
						The receipt also recorded three seconds of software thermal slowdown over roughly 25
						minutes of observed load, with no hardware thermal slowdown recorded. That observation
						window is distinct from the 15-minute verification run. I would not turn it into a claim
						that the card never throttled.
					</p>
					<p>
						The next controlled question was outside the card. With both GPU limits held at 250 W, a
						later <a href={resolve('/benchmarks/rtx-3090-airflow')}>automatic-airflow test</a>
						lowered the upper hotspot mean by 3.55 °C during long-input requests. It kept the GPU fan
						curves unchanged and measured the motherboard-fan intervention separately.
					</p>
					<p>
						The next work was cooling control and a measured power-limit comparison. <a
							href={resolve('/benchmarks/rtx-3090-power-limits')}>The later 250–280 W campaign</a
						> explains why 250 W became my everyday choice for that tested model configuration.
					</p>
				</div>
			</section>

			<section class="article-section" aria-labelledby="decision-heading">
				<p class="section-kicker">The practical decision</p>
				<h2 class="section-heading" id="decision-heading">
					Open it for a diagnosis, not a promised number.
				</h2>
				<div class="prose">
					<p>
						This case is relevant to an owner of an aging card with visible pad damage or persistent
						thermal symptoms under a repeatable workload. A high reading alone is a weaker reason:
						first record the power limit, actual draw, fan response and the card’s position in the
						case. My <a href={resolve('/build')}>two-card layout</a> remains part of the explanation.
					</p>
					<p>
						The cost was a physical teardown and reassembly, not just a software setting. The
						working notes flag delicate backplate screws, a fan connector and uncertain pad
						thicknesses. A thicker pad is not automatically a better contact: it can change how the
						cooler sits against the die. I would preserve the original layout and verify the actual
						board before choosing replacement material.
					</p>
					<p>
						There is no matched performance benchmark here and no isolated estimate of pad or paste
						lifespan. The useful result is a serviced card with better reported temperature gaps at
						the recorded operating point. For the question “how much power is worth the heat?”, the
						later <a href={resolve('/benchmarks/rtx-3090-power-limits')}>power-limit study</a>
						provides a different, controlled comparison.
					</p>
				</div>
			</section>

			<aside class="note article-section">
				<strong>What I would carry into the next repair</strong>
				<p>
					Identify the physical board, inspect the actual contact surfaces, record core, hotspot and
					memory readings together, and keep power and fan settings beside the temperature numbers.
					This is the history of one repaired Strix, not a universal pad-thickness or disassembly
					guide.
				</p>
			</aside>

			<section class="article-section source-note" aria-labelledby="source-heading">
				<p class="section-kicker">About this record</p>
				<h2 class="section-heading" id="source-heading">The observation is preserved.</h2>
				<div class="prose">
					<p>
						Based on my dated <em>RTX 3090 Strix — Repad & Repaste</em> notes and the 27 August 2026 repair
						receipt, with the later temperature-channel corrections. The working notes and diagnostic
						logs are retained in my archive.
					</p>
				</div>
				<div class="evidence-links">
					<a href="#verification-heading"
						>Repair observations on this page <span>Different-power historical readings</span></a
					>
					<a href={resolve('/benchmarks/rtx-3090-airflow')}
						>The airflow comparison after the repair <span
							>Same GPU limits, a different motherboard fan policy</span
						></a
					>
					<a href={resolve('/benchmarks/rtx-3090-power-limits')}
						>Power, throughput and GPU energy <span>The later controlled study</span></a
					>
				</div>
			</section>
		</div>
	</div>

	<div class="related-strip">
		<a href={resolve('/build#interventions')}>← Build modifications</a><a
			href={resolve('/build/tweaks/rtx-3090-rebar')}>Next: ReBAR &amp; the memory window →</a
		>
	</div>
</article>

<style>
	.repair-table {
		margin-top: 1.8rem;
	}
	.repair-table caption {
		text-align: left;
		color: var(--muted);
		font-size: 0.76rem;
		padding-bottom: 0.75rem;
	}
	.repair-table td {
		font-family: var(--mono);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.repair-table tbody th {
		text-transform: none;
		letter-spacing: 0;
		font-family: var(--sans);
		font-size: 0.9rem;
		color: var(--ink);
	}
	.repair-caveat,
	.repair-reading {
		margin-top: 1.5rem;
	}
	.note p {
		margin-top: 0.65rem;
	}
	.source-note {
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}
</style>

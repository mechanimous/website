<svelte:options runes={true} />

<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import BenchmarkConditions from '$lib/components/BenchmarkConditions.svelte';
	import {
		airflowThermals,
		airflowPerformance,
		benchmarkSources,
		formatRate,
		formatChange
	} from '$lib/editorial/benchmarks';
</script>

<Seo
	title="RTX 3090 airflow test: cooler GPUs at the same 250 W limits"
	description="Automatic motherboard fan control reduced the upper RTX 3090’s mean hotspot by 3.55 °C in a 42-request comparison. Read the thermal result, tiny speed differences, recovery checks and limitations."
	path="/benchmarks/rtx-3090-airflow"
	image="/editorial/workstation.jpg"
	type="article"
/>

<article class="benchmark-page">
	<nav class="benchmark-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/benchmarks')}>Benchmarks</a><span aria-hidden="true">/</span><span
			aria-current="page">Automatic airflow</span
		>
	</nav>
	<header class="benchmark-header study-intro">
		<div>
			<p class="benchmark-kicker">Cooling / 2 × RTX 3090 / Text inference</p>
			<h1 class="benchmark-title">The next improvement was around the cards.</h1>
			<p class="benchmark-lede">
				<strong>A lower hotspot at the same GPU power limits.</strong>
				After repairing the upper card, I tested whether motherboard fans responding to CPU and GPU temperatures
				could improve the air moving through the case. The useful result was thermal; the small speed
				differences do not establish a performance gain.
			</p>
			<div class="benchmark-meta">
				<span>By Zenith Runeblade</span><time datetime="2026-09-13">Tested 13 September 2026</time
				><span>R2 trial / 42 requests</span>
			</div>
			<div class="benchmark-actions">
				<a href="#test-conditions">Power &amp; unlocks</a>
				<a href="#thermals">Temperature results</a><a href="#performance">Speed & energy</a><a
					href="#method">Method & limits</a
				>
			</div>
		</div>
		<aside class="key-result" aria-label="Observed thermal change">
			<span>Upper hotspot · retained cold64 windows</span><strong>−3.55 °C</strong>
			<p>Mean 91.74 → 88.19 °C. Observed maximum 94 → 90 °C. Both GPU limits stayed at 250 W.</p>
		</aside>
	</header>
	<BenchmarkConditions study="airflow" />

	<section class="chapter chapter-grid" aria-labelledby="question-heading">
		<div>
			<p class="benchmark-kicker">The question after the repair</p>
			<h2 id="question-heading">Better contact still leaves heat to move.</h2>
		</div>
		<div class="article-copy">
			<p>
				The upper ASUS Strix had already received <a href={resolve('/build/tweaks/rtx-3090-repad')}
					>new pads and paste</a
				>. Its reported temperature gaps improved, but it still worked above another loaded GPU. I
				wanted to test a change outside the card before treating another teardown as the next
				answer.
			</p>
			<p>
				This experiment kept the model, driver, GPU fan curves and GPU power limits unchanged. The
				intervention was the motherboard fan policy: CPU/GPU-driven automatic control versus the
				saved original policy. It tests this case and arrangement, not every dual-3090 build.
			</p>
		</div>
	</section>

	<section class="chapter" id="thermals" aria-labelledby="thermals-heading">
		<div class="chapter-heading">
			<h2 id="thermals-heading">The upper card had the most to gain.</h2>
			<a href={asset('/editorial/benchmarks/rtx-3090-airflow-thermals.csv')} download>Thermal CSV</a
			>
		</div>
		<p>
			These values cover the three retained cold64 request windows in each arm. A mean and an
			observed maximum describe different things; neither is a confidence interval. The many sampled
			temperature points are not hundreds of independent experimental repetitions.
		</p>
		<figure class="figure">
			<div class="plot-wrap">
				<picture>
					<source
						media="(max-width: 35rem)"
						srcset={asset('/editorial/benchmarks/airflow-temperatures-mobile.svg')}
						width="360"
						height="1510"
					/>
					<img
						src={asset('/editorial/benchmarks/airflow-temperatures.svg')}
						alt="Mean temperatures with original versus automatic motherboard fan policy: upper core 73.25 versus 69.24 °C, upper hotspot 91.74 versus 88.19 °C, upper LACT VRAM 84.74 versus 81.19 °C; lower core 64.19 versus 62.38 °C, lower hotspot 75.28 versus 73.47 °C, lower LACT VRAM 69.81 versus 67.90 °C; CPU guard channel 64.68 versus 61.21 °C."
						width="1000"
						height="580"
					/>
				</picture>
			</div>
			<figcaption>
				250 W per GPU and P2P on in both arms; firmware unchanged.
				<a href="#test-conditions">Test conditions</a>. Means in °C on a zero-based scale. The
				actual test order was automatic → original. No return arm or ambient normalization was
				recorded.
				<a href={asset('/editorial/benchmarks/airflow-temperatures.svg')} download
					>Download figure</a
				>
			</figcaption>
		</figure>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus enables horizontal table scrolling.) -->
		<div
			class="data-table table-wrap"
			tabindex="0"
			role="region"
			aria-label="Airflow temperature means and maxima, scroll horizontally"
		>
			<table>
				<caption
					>Reported channel values in °C · original policy versus automatic board curve</caption
				>
				<thead
					><tr
						><th scope="col">Reported channel</th><th scope="col">Original mean / max</th><th
							scope="col">Automatic mean / max</th
						><th scope="col">Mean change</th></tr
					></thead
				>
				<tbody
					>{#each airflowThermals as row (row.id)}<tr
							><th scope="row">{row.label}</th><td
								>{row.originalMean.toFixed(2)} / {row.originalMax.toFixed(1)}</td
							><td>{row.automaticMean.toFixed(2)} / {row.automaticMax.toFixed(1)}</td><td
								class="emphasis">{row.change.toFixed(2)} °C</td
							></tr
						>{/each}</tbody
				>
			</table>
		</div>
		<p class="table-note">
			LACT “VRAM” is the software channel label, not an independently calibrated memory-junction
			measurement. The hotspot/VRAM channels’ physical independence was not established. The CPU row
			is the maximum of Tctl/CCD readings used by the test guard. These temperatures do not
			establish universal safe limits or component lifespan.
		</p>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="control-heading">
		<div>
			<p class="benchmark-kicker">What the controller did</p>
			<h2 id="control-heading">Temperature asks. The highest demand wins.</h2>
		</div>
		<div class="article-copy">
			<p>
				R2 used CoolerControl 5.0.0 for the motherboard outputs. The tested board curve selected the
				largest duty demand from three separate curves: CPU Tctl, upper GPU core and lower GPU core.
				It requested 50–100% duty. One output already fixed at full duty stayed there. This was not
				an average of unrelated temperature readings.
			</p>
			<p>
				Controlled outputs reached 100% about 26 seconds after the first inference request and
				stayed full through the retained automatic arm. That is a temperature response, not an
				instantaneous request hook. A loaded model holding VRAM can still be idle.
			</p>
			<p>
				LACT continued to own the GPU fan curves and both 250 W limits. The experiment changed
				motherboard control without asking two programs to write the GPU fan channels.
			</p>
		</div>
	</section>
	<figure class="airflow-control" aria-labelledby="control-caption">
		<div class="control-inputs">
			<span>CPU Tctl curve</span><span>Upper GPU core curve</span><span>Lower GPU core curve</span>
		</div>
		<div class="control-merge">
			<span aria-hidden="true">↓</span><strong>Highest requested duty</strong><span
				>50–100% → controlled motherboard outputs</span
			>
		</div>
		<figcaption id="control-caption">
			R2 policy, shown conceptually. LACT’s GPU curves stay separate. Header numbers are not a
			verified map of individual physical fans.
		</figcaption>
	</figure>
	<section class="chapter" aria-labelledby="fans-heading">
		<h2 id="fans-heading">More case-fan demand. Less GPU-fan demand.</h2>
		<p>
			In the retained cold64 windows, three recorded motherboard outputs rose from mean duty 58.17%,
			38.61% and 30.20% to 100%. Two header tach readings rose from roughly 1,084 to 1,579 RPM and
			866 to 1,792 RPM. The physical header/splitter mapping was still unresolved.
		</p>
		<p>
			The upper GPU’s mean fan0 target fell from 100% to 96.09%; the lower card’s from 75.11% to
			70.86%. This does not establish a quieter computer: the case fans were working harder, and no
			sound-pressure measurement was taken. The operator’s separate confirmation was that all
			visible fans spun and idle noise was acceptable at about 54% motherboard demand.
		</p>
	</section>

	<section class="chapter" id="performance" aria-labelledby="performance-heading">
		<div class="chapter-heading">
			<h2 id="performance-heading">Cooler did not mean meaningfully faster.</h2>
			<a href={asset('/editorial/benchmarks/rtx-3090-airflow-performance.csv')} download
				>Performance CSV</a
			>
		</div>
		<p>
			Prefill moved from 1,396.78 to 1,400.54 input tokens per second: +0.27%. Decode medians were
			around 1% lower with automatic airflow. With this short chronological screening, those small
			differences are descriptive variation, not a compelling speed claim in either direction.
		</p>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus enables horizontal table scrolling.) -->
		<div
			class="data-table table-wrap"
			tabindex="0"
			role="region"
			aria-label="Airflow workload throughput, scroll horizontally"
		>
			<table>
				<caption
					>Median rate, tokens per second · three retained repetitions per workload and arm</caption
				>
				<thead
					><tr
						><th scope="col">Workload / metric</th><th scope="col">Original policy</th><th
							scope="col">Automatic curve</th
						><th scope="col">Reported change</th></tr
					></thead
				>
				<tbody
					>{#each airflowPerformance as row (row.id)}<tr
							><th scope="row">{row.label}<span class="metric-label">{row.metric}</span></th><td
								>{formatRate(row.original)}</td
							><td>{formatRate(row.automatic)}</td><td>{formatChange(row.change)}</td></tr
						>{/each}</tbody
				>
			</table>
		</div>
		<p>
			Cold64 GPU energy was 24,204.9 J with the original policy and 24,091.8 J with automatic
			control (−0.47%). Prose and code rose +1.12% and +2.01%. These are summed GPU counter deltas
			over the request and metric reads. They exclude CPU and case-fan power, so they cannot
			establish whole-computer efficiency or a reduction in the electricity bill.
		</p>
	</section>

	<section class="chapter" id="method" aria-labelledby="method-heading">
		<h2 id="method-heading">Two policies, with restoration between them.</h2>
		<div class="experiment-sequence airflow-sequence">
			<div class="enabled">
				<strong>Automatic curve first</strong><span>7 blocks × 3 workloads = 21 requests</span><span
					>4 warmup blocks, then 3 retained</span
				>
			</div>
			<div>
				<strong>Timed restoration verified</strong><span>Original motherboard policy restored</span
				><span>Required before the baseline began</span>
			</div>
			<div>
				<strong>Original policy second</strong><span>The same 21-request structure</span><span
					>No final automatic return arm</span
				>
			</div>
		</div>
		<div class="chapter-grid">
			<dl class="configuration">
				<div>
					<dt>Machine</dt>
					<dd>
						Upper ASUS Strix + lower Zotac RTX 3090, 24 GB each. <a href={resolve('/build')}
							>Physical build</a
						>.
					</dd>
				</div>
				<div>
					<dt>Engine / model</dt>
					<dd>Qwen3.8-27B in the same pinned vLLM container across both arms.</dd>
				</div>
				<div>
					<dt>Execution</dt>
					<dd>
						TP2, MTP3, one active sequence, W8A16 weights, BF16 compute, FP8 KV. P2P/IPC in both
						directions.
					</dd>
				</div>
				<div>
					<dt>Requests</dt>
					<dd>
						Frozen replay, temperature 0, thinking disabled, forced output lengths. Exact
						input/output counts checked.
					</dd>
				</div>
				<div>
					<dt>Cooling / power</dt>
					<dd>250 W per GPU, unchanged LACT curves, unchanged driver and VBIOS.</dd>
				</div>
			</dl>
			<div class="article-copy">
				<p>
					Every block contained cold64, prose and code. All 42 request validations passed, with
					matched work profiles, output hashes and MTP acceptance. Native timings agreed with
					Prometheus checks; no preemption was recorded.
				</p>
				<p>
					Prefill is uncached input tokens divided by native prefill time. Decode is generated
					tokens after the first divided by native decode time. Stream chunks are not counted as
					tokens.
				</p>
				<p>
					The cold input contained 65,429 tokens. Physical VRAM allocation was about 93%, while the
					sampled logical KV gauge peaked at 42.62%. Those are different measures; this run does not
					establish full-context capacity, concurrent batching or natural reasoning quality.
				</p>
			</div>
		</div>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="recovery-heading">
		<div>
			<p class="benchmark-kicker">Control includes letting go</p>
			<h2 id="recovery-heading">Restoration was part of the experiment.</h2>
		</div>
		<div class="article-copy">
			<p>
				The first installation attempt failed before fan assignments. The corrected R2 service
				passed maximum → automatic → restored → automatic. Its timed expiry was followed by a fresh
				restoration receipt and a check of the original motherboard policy before the comparison
				switched to that policy.
			</p>
			<p>
				The pause between arms deliberately waited for the timed trial to expire. It does not
				measure how long the machine needed to cool. A service timeout status could coexist with a
				verified restoration; the receipt and actual readback explained which happened.
			</p>
			<p>
				A background guard checked sensor freshness, controller heartbeat, configuration, caps and
				temperature bounds. This was layered software supervision, not an independent hardware
				safety controller. A kernel freeze or power loss cannot promise a final restoration action.
			</p>
			<p>
				This page preserves the 13 September trial. Later lifecycle work does not turn this
				particular comparison into a boot, suspend/resume or live sensor-loss acceptance test. It is
				not a downloadable fan-controller installation procedure.
			</p>
		</div>
	</section>

	<section class="chapter" aria-labelledby="limits-heading">
		<h2 id="limits-heading">A useful thermal result, with its edges intact.</h2>
		<div class="decision-list">
			<div>
				<h3>Chronology matters</h3>
				<p>
					Automatic ran before original. There was no return arm, ambient normalization or
					randomized campaign. Four warmup blocks do not prove thermal equilibrium: retained
					upper-hotspot means still drifted 87.84 → 88.28 → 88.44 °C in auto and 91.04 → 91.80 →
					92.38 °C in the original-policy arm.
				</p>
			</div>
			<div>
				<h3>Thermal flags were present</h3>
				<p>
					Six sampled GPU observations had the software thermal-slowdown flag, all with
					simultaneously reported 0% utilization. They do not establish sustained throttling, but
					the run cannot be described as having zero thermal flags. Sequential 1 Hz reads can miss
					shorter events.
				</p>
			</div>
			<div>
				<h3>The optimum is still a question</h3>
				<p>
					This test did not rank 90% against 100% board duty, measure noise, validate every fan’s
					startup at the 50% floor, or establish long-term lifespan. A zero tach channel on a
					splitter does not by itself mean a stopped fan.
				</p>
			</div>
		</div>
	</section>

	<section class="evidence-footer" aria-labelledby="source-heading">
		<h2 id="source-heading">The public extract and its source</h2>
		<p>
			Selected aggregate values transcribed from the dated first-party automatic-airflow report. The
			CSVs and figure preserve the reported units and scope; they are not a fresh run or a
			reanalysis of raw logs. The figure is drawn only from the published thermal CSV.
		</p>
		<p>
			Source report SHA-256 <code class="source-digest">{benchmarkSources.airflow.sha256}</code>
		</p>
		<div class="benchmark-actions">
			<a href={asset('/editorial/benchmarks/rtx-3090-airflow-thermals.csv')} download>Thermal CSV</a
			><a href={asset('/editorial/benchmarks/rtx-3090-airflow-performance.csv')} download
				>Performance CSV</a
			><a href={asset('/editorial/benchmarks/provenance.json')} download
				>Source & figure provenance</a
			>
		</div>
	</section>
	<nav class="next-reading" aria-labelledby="next-heading">
		<h2 id="next-heading">Follow the physical question</h2>
		<div class="reading-links">
			<div>
				<a href={resolve('/build/tweaks/rtx-3090-repad')}>The repair before the airflow test</a
				><span>What pads and paste changed—and why the upper card still needed air.</span>
			</div>
			<div>
				<a href={resolve('/benchmarks/rtx-3090-power-limits')}
					>Then decide how much power is worth it</a
				><span>The later 250–280 W comparison used its own final cooling policy.</span>
			</div>
			<div>
				<a href={resolve('/build')}>The machine around the measurements</a><span
					>Actual components, upper/lower card placement and the case-slot gap.</span
				>
			</div>
		</div>
	</nav>
</article>

<style>
	.airflow-control {
		margin: 2rem 0 0;
		padding: 1.75rem;
		border-block: 1px solid var(--line);
		background: color-mix(in srgb, var(--accent) 4%, transparent);
	}
	.control-inputs {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
		text-align: center;
		color: var(--muted);
		font: 0.8rem/1.7 var(--mono);
	}
	.control-merge {
		display: grid;
		justify-items: center;
		gap: 0.7rem;
		margin-top: 1rem;
	}
	.control-merge > span:first-child {
		color: var(--violet);
		font-size: 1.5rem;
	}
	.control-merge strong {
		color: var(--accent);
		font: 400 1.65rem/1.3 var(--serif);
	}
	.control-merge > span:last-child {
		color: var(--ink);
		font: 0.78rem/1.8 var(--mono);
		text-align: center;
	}
	.airflow-control figcaption {
		max-width: 70ch;
		margin: 1.5rem auto 0;
		text-align: center;
		color: var(--muted);
		font: 0.75rem/1.75 var(--sans);
	}
	.metric-label {
		display: block;
		color: var(--muted);
		font: 0.7rem/1.6 var(--mono);
		margin-top: 0.3rem;
	}
	@media (max-width: 35rem) {
		.airflow-control {
			padding: 1.2rem;
		}
		.control-inputs {
			grid-template-columns: 1fr;
			gap: 0.45rem;
			text-align: left;
		}
	}
</style>

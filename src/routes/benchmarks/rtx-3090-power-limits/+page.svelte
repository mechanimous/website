<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import BenchmarkConditions from '$lib/components/BenchmarkConditions.svelte';
	import {
		powerResults,
		powerTradeoffs,
		benchmarkSources,
		formatRate
	} from '$lib/editorial/benchmarks';
	const range = (values: readonly number[]) => `+${values[0].toFixed(2)}–${values[1].toFixed(2)}%`;
</script>

<Seo
	title="RTX 3090 power limits: is 280 W worth it over 250 W?"
	description="Five visits at 250, 260, 270 and 280 W per RTX 3090. Compare time saved, GPU energy per request, generation speed and cooling demand on a fixed Qwen workload."
	path="/benchmarks/rtx-3090-power-limits"
	image="/editorial/workstation.jpg"
	type="article"
/>

<article class="benchmark-page">
	<nav class="benchmark-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/benchmarks')}>Benchmarks</a><span aria-hidden="true">/</span><span
			aria-current="page">Power limits</span
		>
	</nav>
	<header class="benchmark-header study-intro">
		<div>
			<p class="benchmark-kicker">Power & cooling / 2 × RTX 3090 / Text inference</p>
			<h1 class="benchmark-title">What does another 30 W per card buy?</h1>
			<p class="benchmark-lede">
				<strong>About 5.5% more cold-prefill throughput, with more energy per request.</strong> Raising
				both cards from 250 to 280 W also increased the upper card’s hotspot. I kept 250 W for everyday
				use; 270 W was the measured alternative for shorter long-input waits.
			</p>
			<div class="benchmark-meta">
				<span>By Zenith Runeblade</span><time datetime="2026-09-14">Tested 14 September 2026</time
				><span>Five visits / one campaign</span>
			</div>
			<div class="benchmark-actions">
				<a href="#test-conditions">Power &amp; unlocks</a>
				<a href="#tradeoffs">Speed versus energy</a><a href="#results">All five visits</a><a
					href="#method">Method & configuration</a
				>
			</div>
		</div>
		<aside class="key-result" aria-label="Operating choice">
			<span>My setting after this test</span><strong>250 W / GPU</strong>
			<p>
				280 W saved roughly 5.6–5.9 seconds on the tested 128K request. In the separate cold64 task,
				GPU energy rose 6.35–6.56%.
			</p>
		</aside>
	</header>
	<BenchmarkConditions study="power" />

	<section class="chapter" id="tradeoffs" aria-labelledby="tradeoff-heading">
		<h2 id="tradeoff-heading">More throughput did not mean less energy.</h2>
		<p>
			The cold64 comparison holds the request length constant: 65,429 input tokens and 256 generated
			tokens. A higher limit completed it sooner, but the two GPUs consumed more energy over that
			request. At 280 W, the energy increase exceeded the prefill-throughput increase.
		</p>
		<figure class="figure">
			<div class="plot-wrap">
				<picture>
					<source
						media="(max-width: 35rem)"
						srcset={asset('/editorial/benchmarks/power-speed-energy-mobile.svg')}
						width="360"
						height="810"
					/>
					<img
						src={asset('/editorial/benchmarks/power-speed-energy.svg')}
						alt="Cold64 changes versus both 250 W controls: at 260 W, prefill plus 2.22–2.27% and GPU energy plus 1.69–1.89%; at 270 W, plus 4.02–4.07% and plus 3.77–3.98%; at 280 W, plus 5.43–5.48% and plus 6.35–6.56%."
						width="1000"
						height="390"
					/>
				</picture>
			</div>
			<figcaption>
				250–280 W per GPU; P2P on and firmware unchanged at every limit.
				<a href="#test-conditions">Test conditions</a>. Ranges compare each visit with the opening
				and closing 250 W controls. They are not confidence intervals. Throughput and whole-request
				GPU energy measure different things; both are shown for the same cold64 task.
				<a href={asset('/editorial/benchmarks/power-speed-energy.svg')} download>Download figure</a>
			</figcaption>
		</figure>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus enables horizontal table scrolling.) -->
		<div
			class="data-table table-wrap"
			tabindex="0"
			role="region"
			aria-label="Power-limit speed and energy changes, scroll horizontally"
		>
			<table>
				<caption
					>Reported changes against the two 250 W controls. Decode range spans the text, code and
					forced-thinking tasks.</caption
				>
				<thead
					><tr
						><th scope="col">Limit / GPU</th><th scope="col">Cold64 prefill</th><th scope="col"
							>Decode</th
						><th scope="col">Cold64 GPU energy</th><th scope="col">Thinking GPU energy</th></tr
					></thead
				>
				<tbody
					>{#each powerTradeoffs as row (row.watts)}<tr
							><th scope="row">{row.watts} W</th><td class="emphasis">{range(row.prefill)}</td><td
								>{range(row.decode)}</td
							><td>{range(row.coldEnergy)}</td><td>{range(row.thinkingEnergy)}</td></tr
						>{/each}</tbody
				>
			</table>
		</div>
		<p class="table-note">
			Energy is the sum of both GPUs’ NVML cumulative energy-counter deltas over the request and
			metric reads. It is not wall energy for the whole computer, isolated prefill energy or a
			separately calibrated power measurement. <a
				href={asset('/editorial/benchmarks/rtx-3090-power-tradeoffs.csv')}
				download>Download comparison ranges</a
			>.
		</p>
	</section>

	<section class="chapter" aria-labelledby="wait-heading">
		<h2 id="wait-heading">How much waiting did that remove?</h2>
		<p>
			A 130,827-token cold input with 256 output tokens took about 116 seconds at 250 W. At 270 W it
			took 111.52 seconds; at 280 W, 110.07 seconds. The last 10 W per card saved another 1.45
			seconds in this measured task.
		</p>
		<figure class="figure">
			<div class="plot-wrap">
				<picture>
					<source
						media="(max-width: 35rem)"
						srcset={asset('/editorial/benchmarks/power-request-time-mobile.svg')}
						width="360"
						height="740"
					/>
					<img
						src={asset('/editorial/benchmarks/power-request-time.svg')}
						alt="Median total cold128 request time in chronological visit order: 250 W opening 115.621 s, 270 W 111.516 s, 260 W 113.334 s, 280 W 110.068 s, 250 W closing 115.991 s. Zero-based time axis; lower is better."
						width="1000"
						height="410"
					/>
				</picture>
			</div>
			<figcaption>
				Two assessed cold128 requests per visit, after warmup. All outputs were forced to the same
				length. The return to 250 W is a drift check, not a second randomized campaign. <a
					href={asset('/editorial/benchmarks/power-request-time.svg')}
					download>Download figure</a
				>
			</figcaption>
		</figure>
	</section>

	<section class="chapter" id="results" aria-labelledby="results-heading">
		<div class="chapter-heading">
			<h2 id="results-heading">All five visits, in the order they ran.</h2>
			<a href={asset('/editorial/benchmarks/rtx-3090-power-limits.csv')} download
				>Download visit CSV</a
			>
		</div>
		<p>
			The sequence was 250 → 270 → 260 → 280 → 250 W on both cards. Each visit had a separate
			cooldown and warmup. Rates and request times below are assessed medians; hotspot is the
			maximum across all assessed tasks in that visit.
		</p>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus enables horizontal table scrolling.) -->
		<div
			class="data-table table-wrap"
			tabindex="0"
			role="region"
			aria-label="Power-limit visits and request times, scroll horizontally"
		>
			<table>
				<caption
					>Prefill and decode: tokens per second. Total request time: seconds. Upper-card hotspot:
					maximum °C.</caption
				>
				<thead
					><tr
						><th scope="col">Visit / limit per GPU</th><th scope="col">Cold64<br />prefill tok/s</th
						><th scope="col">Cold64<br />total s</th><th scope="col">Cold128<br />total s</th><th
							scope="col">Code<br />decode tok/s</th
						><th scope="col">Thinking<br />decode tok/s</th><th scope="col">Hotspot<br />max °C</th
						></tr
					></thead
				>
				<tbody
					>{#each powerResults as row (row.id)}<tr
							><th scope="row">{row.label}</th><td>{formatRate(row.prefill)}</td><td
								>{row.seconds64k.toFixed(3)}</td
							><td class="emphasis">{row.seconds128k.toFixed(3)}</td><td
								>{formatRate(row.codeDecode)}</td
							><td>{formatRate(row.thinkingDecode)}</td><td>{row.hotspot}</td></tr
						>{/each}</tbody
				>
			</table>
		</div>
		<p class="table-note">
			Cold64, short text and code each have three assessed repetitions per visit; cold128 and forced
			thinking have two. “Thinking” is a fixed-length stress workload. Its tok/s is not a measure of
			answer quality or natural reasoning length.
		</p>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="cooling-heading">
		<h2 id="cooling-heading">The upper card asked for more cooling.</h2>
		<div class="article-copy">
			<p>
				The upper-card hotspot maximum rose from <strong>91 °C at 250 W to 95 °C at 280 W</strong>.
				During assessed 128K requests, its first logical fan channel averaged about 2,590 RPM at the
				opening 250 W visit and 2,982 RPM at 280 W.
			</p>
			<p>
				The second logical channel stayed near 2,410 RPM. These are software readbacks, not a
				physical map of every rotor.
			</p>
			<p>
				Every visit used the same automatic fan policy: the GPU curve requested 85% at 50–70 °C
				core, rising to 100% at 75 °C. Higher power could therefore call for more fan without a
				curve change. The <a href={resolve('/build/tweaks/rtx-3090-repad')}>earlier repair record</a
				> describes the card’s thermal history; it is a separate experiment.
			</p>
			<p>
				<strong>Neither sound pressure nor room temperature was measured.</strong> These observations
				support higher cooling demand, not a decibel claim, acoustic acceptance or an ambient-normalized
				thermal comparison.
			</p>
		</div>
	</section>

	<section class="chapter chapter-grid" id="method" aria-labelledby="method-heading">
		<h2 id="method-heading">Change the limit. Keep the task fixed.</h2>
		<dl class="configuration">
			<div>
				<dt>Machine</dt>
				<dd>
					<a href={resolve('/build')}>The dual RTX 3090 workstation</a>; symmetric per-GPU limits.
					Same kernel, driver and CPU power-saver policy. No voltage, clock-offset, firmware or boot
					change.
				</dd>
			</div>
			<div>
				<dt>Model / engine</dt>
				<dd>
					Qwen3.8-27B W8A16, MTP3; vLLM 0.27.2rc1.dev77, with the same pinned image as the P2P
					campaign.
				</dd>
			</div>
			<div>
				<dt>Execution</dt>
				<dd>
					Tensor parallel 2 / pipeline parallel 1; one sequence; P2P enabled. This is not a
					batched-service test.
				</dd>
			</div>
			<div>
				<dt>Warmup</dt>
				<dd>
					Cooldown, then 4–8 warmup blocks. The last three hotspot and LACT-VRAM block means had to
					span no more than 1 °C on each GPU. All five visits met the settling criterion.
				</dd>
			</div>
			<div>
				<dt>Long inputs</dt>
				<dd>
					Cold64: 65,429 prompt + 256 output tokens. Cold128: 130,827 + 256. Prefix-cache-cold
					inputs.
				</dd>
			</div>
			<div>
				<dt>Short inputs</dt>
				<dd>
					Text: 70 + 512 tokens. Code: 84 + 512. Forced thinking: 88 + 4,096. Output lengths used <code
						>ignore_eos</code
					>.
				</dd>
			</div>
			<div>
				<dt>Cross-checks</dt>
				<dd>
					Each request checked tokens, cache, MTP work and native times against Prometheus sums. 155
					completed requests including warmups; 5,137 telemetry samples over about 85.6 minutes.
				</dd>
			</div>
		</dl>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="limits-heading">
		<h2 id="limits-heading">What returning to 250 W tells us.</h2>
		<div class="article-copy">
			<p>
				The closing control stayed close to the opening visit: cold64 prefill changed −0.05%, code
				decode +0.07%, and forced-thinking decode −0.04%. This is useful evidence of limited
				end-to-end drift, but the five visits were sequential and not randomized.
			</p>
			<p>
				A real agent with a large reused prefix may spend less time processing new input and benefit
				less from a higher power limit. That is an interpretation of the workload split, not a
				separate cache-hit result from this campaign. The test also did not fill the configured 262K
				context or qualify concurrency.
			</p>
			<p>
				Fifteen thermal-flag observations were retained: fourteen at reported zero busy and one at
				17% busy during a 260 W warmup transition. That does not establish sustained throttling or
				justify saying that no thermal flag occurred.
			</p>
			<p>
				Eleven zero or missing fan-channel readings appeared across five samples during the initial
				curve switch, before the model started. The runner waited through that transition. These
				readings do not prove a physical rotor stop. The report separately verified restoration of
				the prior GPU configuration, fan settings and 250 W limits after testing.
			</p>
		</div>
	</section>

	<section class="chapter" aria-labelledby="choice-heading">
		<h2 id="choice-heading">Choose the tradeoff, then test your workload.</h2>
		<div class="decision-list">
			<div>
				<h3>250 W / my daily choice</h3>
				<p>
					The lower GPU-energy setting in this comparison, with lower measured cooling demand. A
					practical choice for this machine, not a universal 3090 optimum.
				</p>
			</div>
			<div>
				<h3>270 W / shorter long-input waits</h3>
				<p>
					About four seconds saved on the measured 128K task against either control. Worth
					considering when those waits matter more than the extra energy.
				</p>
			</div>
			<div>
				<h3>280 W / a smaller final step</h3>
				<p>
					Another 1.45 seconds off that request versus 270 W, with a hotter upper card. Recheck the
					tradeoff before adopting it for another model or cooling setup.
				</p>
			</div>
		</div>
	</section>

	<footer class="evidence-footer">
		<h2>Source & downloadable evidence</h2>
		<p>
			Selected aggregates from Zenith Runeblade’s first-party report, <em
				>{benchmarkSources.power.title}</em
			>, dated 14 September 2026. The visit CSV preserves its five result rows; the comparison CSV
			preserves its reported percentage ranges. Figures use those extracts, not a new analysis of
			raw runs.
		</p>
		<div class="benchmark-actions">
			<a href={asset('/editorial/benchmarks/rtx-3090-power-limits.csv')} download>Five-visit CSV</a
			><a href={asset('/editorial/benchmarks/rtx-3090-power-tradeoffs.csv')} download
				>Comparison ranges CSV</a
			><a href={asset('/editorial/benchmarks/provenance.json')} download>Provenance JSON</a>
		</div>
		<p>Source report SHA-256 <code class="source-digest">{benchmarkSources.power.sha256}</code></p>
	</footer>
	<nav class="next-reading" aria-labelledby="next-heading">
		<h2 id="next-heading">Follow the hardware and the other variable</h2>
		<div class="reading-links">
			<div>
				<a href={resolve('/build')}>The machine and its airflow constraints</a><span
					>Physical placement is part of the thermal context.</span
				>
			</div>
			<div>
				<a href={resolve('/build/tweaks/rtx-3090-repad')}>The Strix repair record</a><span
					>What changed after pads and paste, with the original power confound preserved.</span
				>
			</div>
			<div>
				<a href={resolve('/benchmarks/rtx-3090-p2p')}>What P2P changed at 250 W</a><span
					>A separate transport comparison with matched off/on/off inputs.</span
				>
			</div>
		</div>
	</nav>
</article>

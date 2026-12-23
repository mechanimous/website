<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import BenchmarkConditions from '$lib/components/BenchmarkConditions.svelte';
	import P2PWaitComparison from '$lib/components/P2PWaitComparison.svelte';
	import {
		p2pResults,
		benchmarkSources,
		formatRate,
		formatChange
	} from '$lib/editorial/benchmarks';
</script>

<Seo
	title="Does P2P make two RTX 3090s faster? A matched Qwen benchmark"
	description="Cold prefill improved 7.9–9.3% in this dual RTX 3090 test. Compare both controls, first-token waits, decode gains and the limits of a community-patched P2P setup."
	path="/benchmarks/rtx-3090-p2p"
	image="/editorial/workstation.jpg"
	type="article"
/>

<article class="benchmark-page">
	<nav class="benchmark-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/benchmarks')}>Benchmarks</a><span aria-hidden="true">/</span><span
			aria-current="page">P2P transport</span
		>
	</nav>
	<header class="benchmark-header study-intro">
		<div>
			<p class="benchmark-kicker">Transport / 2 × RTX 3090 / Text inference</p>
			<h1 class="benchmark-title">Does P2P make two RTX 3090s faster?</h1>
			<p class="benchmark-lede">
				<strong>Yes, most clearly while processing a long new prompt.</strong> Cold prefill improved 7.9–9.3%
				in this Qwen test. Generating the answer improved less, and the smallest gains were close enough
				to control drift to deserve caution.
			</p>
			<div class="benchmark-meta">
				<span>By Zenith Runeblade</span><time datetime="2026-09-10">Tested 10 September 2026</time
				><span>One off → on → off campaign</span>
			</div>
			<div class="benchmark-actions">
				<a href="#test-conditions">Power &amp; unlocks</a>
				<a href="#results">Compare the results</a><a href="#method">Method & configuration</a><a
					href={asset('/editorial/benchmarks/rtx-3090-p2p.csv')}
					download>Download aggregate CSV</a
				>
			</div>
		</div>
		<aside class="key-result" aria-label="Practical result">
			<span>Cold 64K / time to first token</span>
			<strong>47.40 seconds</strong>
			<p>
				With P2P, versus 51.00 and 51.27 seconds in the two controls. About 3.6–3.9 seconds less
				waiting on this input.
			</p>
		</aside>
	</header>
	<BenchmarkConditions study="p2p" />

	<section class="chapter chapter-grid" aria-labelledby="changed-heading">
		<div>
			<p class="benchmark-kicker">The question</p>
			<h2 id="changed-heading">A faster link, or a faster answer?</h2>
		</div>
		<div class="article-copy">
			<p>
				Tensor parallelism splits one model across both GPUs. They exchange intermediate results
				during a request. P2P lets them transfer those data directly between GPU memories. Here,
				both cards used PCIe Gen4 ×8 links through the host bridge; there was no NVLink.
			</p>
			<p>
				The test separates two parts of the work. <strong>Prefill</strong> processes new input
				tokens. <strong>Decode</strong> generates the answer after its first token. A transport improvement
				can help these phases by different amounts, so a single “tokens per second” headline would hide
				the useful distinction.
			</p>
			<p>
				This experiment changes the NCCL transport setting on an already patched driver. It does not
				compare a stock driver with the complete upgrade. The <a
					href={resolve('/build/tweaks/rtx-3090-p2p')}>P2P migration story</a
				> covers how the peer path was enabled and checked.
			</p>
		</div>
	</section>

	<section class="chapter" id="results" aria-labelledby="results-heading">
		<h2 id="results-heading">Most of the gain came before generation.</h2>
		<p>
			For all three uncached context classes, prefill gained more than decode. The percentages below
			are medians of matched repetition effects against both controls, with four matched triplets
			per context.
		</p>
		<figure class="figure">
			<div class="plot-wrap">
				<picture>
					<source
						media="(max-width: 35rem)"
						srcset={asset('/editorial/benchmarks/p2p-phase-gains-mobile.svg')}
						width="360"
						height="770"
					/>
					<img
						src={asset('/editorial/benchmarks/p2p-phase-gains.svg')}
						alt="Paired cold throughput improvements: prefill 9.33%, 9.06%, 7.87% at 8K, 32K, 64K; decode 2.36%, 1.73%, 1.98%. The horizontal scale begins at zero."
						width="1000"
						height="390"
					/>
				</picture>
			</div>
			<figcaption>
				250 W per GPU in all arms; same patched driver and ReBAR/VBIOS. Only NCCL P2P changed.
				<a href="#test-conditions">Test conditions</a>. All 12 individual cold-prefill triplets were
				positive. This is one chronological campaign, not 12 independent whole-system experiments.
				<a href={asset('/editorial/benchmarks/p2p-phase-gains.svg')} download>Download figure</a>
			</figcaption>
		</figure>
		<P2PWaitComparison />
		<p class="table-note">
			The first token may be whitespace. <a
				href={asset('/editorial/benchmarks/rtx-3090-p2p-ttft.csv')}
				download>Download first-token medians</a
			>.
		</p>
	</section>

	<section class="chapter" aria-labelledby="full-comparison">
		<div class="chapter-heading">
			<h2 id="full-comparison">Both controls stay in the comparison.</h2>
			<a href={asset('/editorial/benchmarks/rtx-3090-p2p.csv')} download
				>Six-scenario aggregate CSV</a
			>
		</div>
		<p>
			“Cold” means the prefix was not already cached. “Hot” reuses much of the prefix: its prefill
			rate counts only newly processed tokens. Those rates cannot be treated as throughput for
			processing the entire nominal context again.
		</p>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus enables horizontal table scrolling.) -->
		<div
			class="data-table table-wrap"
			tabindex="0"
			role="region"
			aria-label="P2P throughput and paired effects, scroll horizontally"
		>
			<table>
				<caption
					>Prefill medians in tok/s, followed by paired percentage effects. Positive throughput is
					faster; negative TTFT is less waiting.</caption
				>
				<thead
					><tr
						><th scope="col">Scenario</th><th scope="col">Triplets</th><th scope="col"
							>B1 off<br />tok/s</th
						><th scope="col">C on<br />tok/s</th><th scope="col">B2 off<br />tok/s</th><th
							scope="col">Prefill<br />change</th
						><th scope="col">Decode<br />change</th><th scope="col">TTFT<br />change</th></tr
					></thead
				>
				<tbody
					>{#each p2pResults as row (row.id)}<tr
							><th scope="row">{row.label}</th><td>{row.n}</td><td>{formatRate(row.before)}</td><td
								class="emphasis">{formatRate(row.enabled)}</td
							><td>{formatRate(row.after)}</td><td>{formatChange(row.prefillChange)}</td><td
								>{formatChange(row.decodeChange)}</td
							><td>{formatChange(row.ttftChange)}</td></tr
						>{/each}</tbody
				>
			</table>
		</div>
		<p class="table-note">
			For each matched repetition: C / mean(B1, B2) − 1. The report then takes the median of those
			effects. Computing a ratio from the displayed arm medians will not necessarily reproduce that
			paired percentage.
		</p>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="decode-heading">
		<h2 id="decode-heading">Why I would not promise “2% faster answers.”</h2>
		<div class="article-copy">
			<p>
				In the separately reported short-text and short-code series, paired decode gains were about <strong
					>1.7–1.8%</strong
				>. But the closing control was already about <strong>2.1%</strong> faster than the opening control.
				C exceeded B2 alone by only about 0.7%.
			</p>
			<p>
				That leaves a small favorable difference, with a time-order effect large enough to matter.
				Cold decode had much smaller control drift, around ±0.2%, so the same caution does not erase
				every decode result.
			</p>
			<p>
				Two natural-stop tasks with roughly 156K input tokens finished about 5.2% sooner than the
				average control time and returned correct results in all arms. They are useful long-input
				observations, not a broad answer-quality evaluation.
			</p>
		</div>
	</section>

	<section class="chapter" id="method" aria-labelledby="method-heading">
		<h2 id="method-heading">Same patched stack. Three transport arms.</h2>
		<div class="experiment-sequence" aria-label="Chronological experiment sequence">
			<div><strong>B1 / P2P off</strong><span>SHM/direct</span><span>NCCL_P2P_DISABLE=1</span></div>
			<div class="enabled">
				<strong>C / P2P on</strong><span>P2P/IPC</span><span>NCCL_P2P_DISABLE=0</span>
			</div>
			<div><strong>B2 / P2P off</strong><span>SHM/direct</span><span>NCCL_P2P_DISABLE=1</span></div>
		</div>
		<p>
			C and B2 replayed frozen inputs from B1. All arms kept the same patched driver, 250 W limits,
			PCIe topology, disabled custom all-reduce and <code>NCCL_CUMEM_ENABLE=0</code>. These are
			recorded settings, not a current installation recipe.
		</p>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="configuration-heading">
		<h2 id="configuration-heading">The configuration behind the numbers.</h2>
		<dl class="configuration">
			<div>
				<dt>Machine</dt>
				<dd>
					2 × RTX 3090, 24 GB each; 250 W each; PCIe Gen4 ×8 / ×8 under load, PHB topology, no
					NVLink. <a href={resolve('/build')}>See the workstation and slots</a>.
				</dd>
			</div>
			<div>
				<dt>Model</dt>
				<dd>
					Qwen3.8-27B W8A16-MTP, as named by the recorded model and API. Its config identifies the <code
						>qwen3_5</code
					> architecture.
				</dd>
			</div>
			<div>
				<dt>Engine</dt>
				<dd>vLLM <code>0.27.2rc1.dev77+gac7509e2b</code>; PyTorch <code>2.13.0+cu130</code>.</dd>
			</div>
			<div>
				<dt>Precision</dt>
				<dd>INT8 weights and BF16 activations (W8A16); FP8 E4M3 KV cache.</dd>
			</div>
			<div>
				<dt>Execution</dt>
				<dd>TP2 / PP1; one sequence at a time; MTP3; piecewise CUDA graphs; 8,192 batch tokens.</dd>
			</div>
			<div>
				<dt>Cache</dt>
				<dd>
					Prefix caching and chunked prefill; memory utilization 0.92. Configured context ceiling
					262,144 tokens; longest tested prompt + output was 164,103.
				</dd>
			</div>
			<div>
				<dt>Driver / OS</dt>
				<dd>
					NVIDIA Open 610.57.04 with a community P2P patch, GSP enabled; Linux 7.1.8-1-default.
				</dd>
			</div>
			<div>
				<dt>NCCL identity</dt>
				<dd>
					Initialization logs report 2.30.7+cuda13.3; the Torch API reports 2.29.7. The report
					preserves both observations.
				</dd>
			</div>
		</dl>
	</section>

	<section class="chapter chapter-grid" aria-labelledby="limits-heading">
		<h2 id="limits-heading">What the experiment establishes.</h2>
		<div class="article-copy">
			<p>
				<strong>Matched work:</strong> 318 requests completed across the full campaign, 106 per arm. The
				primary analysis retained 77 matched triplets after warmups and separately reported first cold
				cycles. Its analysis policy was recorded after B1 started and before C, not before every baseline
				result.
			</p>
			<p>
				<strong>Correct transport:</strong> direct peer-data checks passed 162/162 cases; two-process
				NCCL passed 9/9 runs. Those checks support data transfer correctness. They do not establish general
				long-term stability.
			</p>
			<p>
				<strong>Remaining uncertainty:</strong> there was one chronological block, no randomized arm order
				and no locked clocks. CPU/environment conditions were not identical. The report still lacked the
				kernel-log review for the load window, so it did not establish the absence of Xid events.
			</p>
			<p>
				Five software thermal flags were sampled between measured cohorts at reported zero
				utilization. None was captured inside assigned measured intervals; sampling cannot exclude
				shorter events. The 262K configured limit was not tested to capacity. The original
				production model remained stopped and unchanged at campaign close.
			</p>
		</div>
	</section>

	<section class="chapter" aria-labelledby="decision-heading">
		<h2 id="decision-heading">How I use this result.</h2>
		<div class="decision-list">
			<div>
				<h3>Large new inputs</h3>
				<p>
					P2P was worth pursuing for this TP2 workload. The reduction in first-token wait is clearer
					than a claim about general answer speed.
				</p>
			</div>
			<div>
				<h3>Short or cached work</h3>
				<p>
					Measure the actual task. A reused prefix changes the amount of prefill work, and short
					decode gains were small relative to control drift.
				</p>
			</div>
			<div>
				<h3>A different machine</h3>
				<p>
					Confirm the actual transport and compare matched requests again. Driver support, batching,
					quantization and topology are part of the result.
				</p>
			</div>
		</div>
	</section>

	<footer class="evidence-footer">
		<h2>Source & downloadable evidence</h2>
		<p>
			Selected aggregates from Zenith Runeblade’s first-party report, <em
				>{benchmarkSources.p2p.title}</em
			>. The six-scenario CSV and three first-token medians transcribe that report. The figure uses
			those published aggregates; none is a raw-run reanalysis.
		</p>
		<div class="benchmark-actions">
			<a href={asset('/editorial/benchmarks/rtx-3090-p2p.csv')} download>Throughput & effects CSV</a
			><a href={asset('/editorial/benchmarks/rtx-3090-p2p-ttft.csv')} download>First-token CSV</a><a
				href={asset('/editorial/benchmarks/provenance.json')}
				download>Provenance JSON</a
			>
		</div>
		<p>
			Public files support inspecting and replotting the displayed aggregates. Frozen requests, the
			runner, per-repeat measurements and exact model/container pins are not included, so this is
			not a runnable reproduction package. The report hash identifies the private source; it cannot
			independently verify a report that is not supplied here.
			<a href={asset('/editorial/benchmarks/configuration-evidence.json')} download
				>Configuration &amp; evidence manifest</a
			>.
		</p>
		<p>Source report SHA-256 <code class="source-digest">{benchmarkSources.p2p.sha256}</code></p>
	</footer>
	<nav class="next-reading" aria-labelledby="next-heading">
		<h2 id="next-heading">The setup, the change, the next experiment</h2>
		<div class="reading-links">
			<div>
				<a href={resolve('/build')}>Inside the dual-3090 workstation</a><span
					>Components, slot placement and the constraints behind these tests.</span
				>
			</div>
			<div>
				<a href={resolve('/build/tweaks/rtx-3090-p2p')}>Enabling and validating the peer path</a
				><span>The driver migration and correctness checks before this comparison.</span>
			</div>
			<div>
				<a href={resolve('/benchmarks/rtx-3090-power-limits')}>Is another 30 W per card worth it?</a
				><span>A separate test of speed, GPU energy and cooling demand.</span>
			</div>
		</div>
	</nav>
</article>

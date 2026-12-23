<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import Seo from '$lib/components/Seo.svelte';
	import { formatRate } from '$lib/editorial/benchmarks';
	import { benchmarkConditions } from '$lib/editorial/benchmark-conditions';
	import {
		benchmarkModalities,
		benchmarkProfiles,
		benchmarkStudies,
		catalogueSelection,
		groupPrefillRows,
		type PrefillOrder
	} from '$lib/editorial/benchmark-catalogue';

	const query = $derived(new URLSearchParams(page.url.search));
	const selection = $derived(catalogueSelection(query));
	const profileRows = $derived(selection.profile?.rows ?? []);
	const studies = $derived(
		benchmarkStudies.filter((study) => profileRows.some((row) => row.campaign === study.campaign))
	);
	const contexts = $derived([
		...new Set(
			[...profileRows].sort((a, b) => a.contextRank - b.contextRank).map((row) => row.context)
		)
	]);
	const campaign = $derived(
		studies.find((study) => study.campaign === query.get('study'))?.campaign ?? 'all'
	);
	const context = $derived(contexts.find((item) => item === query.get('context')) ?? 'all');
	const cache = $derived(['Cold', 'Hot'].find((item) => item === query.get('cache')) ?? 'all');
	const sort = $derived(
		(['newest', 'prefill-desc', 'prefill-asc', 'context'] as PrefillOrder[]).find(
			(item) => item === query.get('sort')
		) ?? 'newest'
	);
	const hasFilters = $derived(
		campaign !== 'all' || context !== 'all' || cache !== 'all' || sort !== 'newest'
	);
	const rows = $derived(
		profileRows.filter(
			(row) =>
				(campaign === 'all' || row.campaign === campaign) &&
				(context === 'all' || row.context === context) &&
				(cache === 'all' || row.cache === cache)
		)
	);
	const groups = $derived(groupPrefillRows(rows, sort));

	function updateSelection(key: string, value: string) {
		const url = new URL(page.url);
		url.searchParams.set(key, value);
		const downstream: Record<string, string[]> = {
			model: ['engine', 'quant', 'study', 'context', 'cache', 'sort'],
			engine: ['quant', 'study', 'context', 'cache', 'sort'],
			quant: ['study', 'context', 'cache', 'sort']
		};
		for (const field of downstream[key] ?? []) url.searchParams.delete(field);
		void goto(resolve(`/benchmarks?${url.searchParams.toString()}${url.hash}`), {
			noScroll: true,
			keepFocus: true
		});
	}
	function resetFilters() {
		const url = new URL(page.url);
		for (const field of ['study', 'context', 'cache', 'sort']) url.searchParams.delete(field);
		void goto(resolve(`/benchmarks?${url.searchParams.toString()}${url.hash}`), {
			noScroll: true,
			keepFocus: true
		});
	}
	function modelCount(modality: string) {
		return new Set(
			benchmarkProfiles
				.filter((profile) => profile.modality === modality)
				.map((profile) => profile.model.id)
		).size;
	}
</script>

<Seo
	title="Local AI benchmarks by model, engine and quantization"
	description="Browse local AI measurements by modality, model, engine and quantization. Start with Qwen3.8-27B on dual RTX 3090 GPUs, with P2P, power and airflow studies."
	path="/benchmarks"
	image="/editorial/workstation.jpg"
/>

<div class="benchmark-page catalogue-page">
	<header class="benchmark-header catalogue-header">
		<div>
			<p class="benchmark-kicker">Benchmarks / The measurement catalogue</p>
			<h1 class="benchmark-title">Local models.<br /><em>Measured here.</em></h1>
		</div>
		<div class="header-note">
			<p>
				Start with what you want to run. Follow the model, engine and quantization to the actual
				test conditions and results.
			</p>
			<a href={resolve('/build')}>Test machine: dual RTX 3090 <span aria-hidden="true">↗</span></a>
		</div>
	</header>

	<section class="catalogue" id="catalogue" aria-labelledby="modality-title">
		<div class="section-label">
			<h2 id="modality-title">01 / Modality</h2>
			<span>Browse by the task being measured</span>
		</div>
		<nav class="modality-list" aria-label="Benchmark modalities">
			{#each benchmarkModalities as modality (modality.id)}
				{@const count = modelCount(modality.id)}
				<a
					href={resolve(`/benchmarks?modality=${modality.id}`)}
					aria-current={selection.modality.id === modality.id ? 'true' : undefined}
					data-sveltekit-noscroll
				>
					<span class="modality-name">{modality.label}</span>
					<span class="modality-task">{modality.task}</span>
					<span class={['coverage', { measured: count > 0 }]}
						>{count
							? `${count} measured model${count === 1 ? '' : 's'}`
							: 'No measurements yet'}</span
					>
				</a>
			{/each}
		</nav>

		{#if selection.profile && selection.model && selection.engine && selection.quant}
			<div class="configuration-path" aria-label="Selected benchmark configuration">
				<div class="path-model">
					<span id="model-label" class="path-label">02 / Model</span>
					{#if selection.models.length > 1}
						<select
							id="model-choice"
							aria-labelledby="model-label"
							value={selection.model.id}
							onchange={(event) => updateSelection('model', event.currentTarget.value)}
						>
							{#each selection.models as option (option.id)}<option value={option.id}
									>{option.label}</option
								>{/each}
						</select>
					{:else}<h2 id="model-choice">{selection.model.label}</h2>{/if}
					<p>{selection.profile.identityNote}</p>
				</div>
				<div>
					<span id="engine-label" class="path-label">03 / Engine</span>
					{#if selection.engines.length > 1}
						<select
							id="engine-choice"
							aria-labelledby="engine-label"
							value={selection.engine.id}
							onchange={(event) => updateSelection('engine', event.currentTarget.value)}
						>
							{#each selection.engines as option (option.id)}<option value={option.id}
									>{option.label}</option
								>{/each}
						</select>
					{:else}<strong id="engine-choice">{selection.engine.label}</strong>{/if}
					<p class="engine-version">{selection.engine.version}</p>
				</div>
				<div>
					<span id="quant-label" class="path-label">04 / Quant / precision</span>
					{#if selection.quants.length > 1}
						<select
							id="quant-choice"
							aria-labelledby="quant-label"
							value={selection.quant.id}
							onchange={(event) => updateSelection('quant', event.currentTarget.value)}
						>
							{#each selection.quants as option (option.id)}<option value={option.id}
									>{option.label}</option
								>{/each}
						</select>
					{:else}<strong id="quant-choice">{selection.quant.label}</strong>{/if}
					<p>8-bit weights · 16-bit activations</p>
				</div>
			</div>
			<div class="configuration-footnote">
				<span>{selection.profile.executionNote}</span><span
					>{studies.length} studies · {profileRows.length} selected prefill extracts</span
				>
			</div>
			<p class="configuration-note">
				{selection.profile.precisionNote}
				<a href={asset('/editorial/benchmarks/configuration-evidence.json')} download
					>Configuration &amp; evidence manifest</a
				>.
			</p>
		{:else}
			<div class="unmeasured" aria-live="polite">
				<p class="path-label">{selection.modality.label}</p>
				<h2>No measurements yet.</h2>
				<p>{selection.modality.note}</p>
				{#if selection.modality.id === 'image'}
					<a href={resolve('/workflows/qwen-image-local')}
						>Read the Qwen-Image workflow <span aria-hidden="true">↗</span></a
					>
				{:else if selection.modality.id === 'video'}
					<a href={resolve('/workflows/image-to-video-local')}
						>Read the LTX-2.5 workflow <span aria-hidden="true">↗</span></a
					>
				{:else}<a href={resolve('/benchmarks?modality=llms')}
						>Explore the measured LLM configuration <span aria-hidden="true">↗</span></a
					>{/if}
			</div>
		{/if}
	</section>

	{#if selection.profile}
		<section class="studies-section" aria-labelledby="studies-title">
			<div class="section-label">
				<h2 id="studies-title">Studies in this configuration</h2>
				<a href="#measurements">Browse prefill extracts ↓</a>
			</div>
			<p class="study-context">
				These experiments change the hardware settings around the same model. They measure
				transport, power and cooling; they do not rank different models or answer quality.
			</p>
			<div class="study-directory">
				{#each studies as study (study.path)}
					{@const conditions = benchmarkConditions[study.conditions]}
					<article>
						<h3>
							<a href={resolve(study.path)}>{study.title} <span aria-hidden="true">↗</span></a>
						</h3>
						<p class="study-question">{study.question}</p>
						<p class="study-number">{study.result}<span>{study.metric}</span></p>
						<p class="study-limit">{study.limit}</p>
						<div class="study-conditions">
							<span>{conditions.power}</span><span>P2P: {conditions.peerAccess}</span>
							<a href={resolve(`${study.path}#test-conditions`)}
								>ReBAR, firmware &amp; test setup ↗</a
							>
						</div>
					</article>
				{/each}
			</div>
		</section>

		<section class="chapter" id="measurements" aria-labelledby="measurements-heading">
			<div class="chapter-heading">
				<h2 id="measurements-heading">Selected prefill measurements.</h2>
				<a href={asset('/editorial/benchmarks/provenance.json')} download>Source notes</a>
			</div>
			<p>
				P2P rows show the enabled arm; power rows show individual visits; airflow rows show both
				policies. These {profileRows.length} aggregate extracts cover one metric. The full studies retain
				the controls, other workloads and downloadable data.
			</p>
			<nav class="metric-links" aria-label="Other measured outcomes">
				<a href={resolve('/benchmarks/rtx-3090-p2p#first-token-comparison')}>First-token wait</a>
				<a href={resolve('/benchmarks/rtx-3090-power-limits#results')}
					>128K request time &amp; decode</a
				>
				<a href={resolve('/benchmarks/rtx-3090-airflow#thermals')}>Temperature results</a>
			</nav>
			<p class="comparison-note" id="comparison-guidance">
				<strong>Compare within a group.</strong> Rows stay grouped by study, context class and cache state.
				Prefill ordering applies only inside each group. Hot prompts reuse a prefix and count only newly
				processed tokens; their rates do not measure processing the whole context again.
			</p>
			<div class="filters" aria-label="Filter benchmark results">
				<label
					>Study<select
						value={campaign}
						onchange={(event) => updateSelection('study', event.currentTarget.value)}
					>
						<option value="all">All studies</option>{#each studies as study (study.campaign)}<option
								value={study.campaign}>{study.campaign}</option
							>{/each}
					</select></label
				>
				<label
					>Context class<select
						value={context}
						onchange={(event) => updateSelection('context', event.currentTarget.value)}
					>
						<option value="all">All contexts</option>{#each contexts as option (option)}<option
								>{option}</option
							>{/each}
					</select></label
				>
				<label
					>Cache state<select
						value={cache}
						onchange={(event) => updateSelection('cache', event.currentTarget.value)}
					>
						<option value="all">All cache states</option><option value="Cold"
							>Cold · uncached</option
						><option value="Hot">Hot · prefix reused</option>
					</select></label
				>
				<label
					>Order by<select
						value={sort}
						aria-describedby="comparison-guidance"
						onchange={(event) => updateSelection('sort', event.currentTarget.value)}
					>
						<option value="newest">Newest study · recorded order</option><option
							value="prefill-desc">Within group: prefill high to low</option
						><option value="prefill-asc">Within group: prefill low to high</option><option
							value="context">Context: small to large</option
						>
					</select></label
				>
			</div>
			<div class="results-status">
				<p role="status" aria-live="polite">
					{rows.length} of {profileRows.length} prefill extracts · {groups.length} groups
				</p>
				<button type="button" class="reset" onclick={resetFilters} disabled={!hasFilters}
					>Reset filters</button
				>
			</div>
			{#if rows.length}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus enables horizontal table scrolling.) -->
				<div
					class="data-table table-wrap"
					tabindex="0"
					role="region"
					aria-label="Selected prefill measurements, scroll horizontally"
				>
					<table>
						<caption
							>{selection.profile.model.label} · {selection.profile.engine.label} · {selection
								.profile.quant.label}. Prefill is newly processed input tokens per second; context
							is a nominal size class.</caption
						>
						<thead
							><tr
								><th scope="col">Scenario / test date</th><th scope="col">Context</th><th
									scope="col">Cache</th
								><th scope="col">Power / P2P</th><th scope="col" class="numeric"
									>Prefill<br />tok/s</th
								></tr
							></thead
						>
						{#each groups as group (group.id)}
							<tbody>
								<tr class="comparison-group"
									><th colspan="5" scope="rowgroup"
										>{group.rows[0].campaign} · {group.rows[0].context} · {group.rows[0].cache ===
										'Cold'
											? 'uncached input'
											: 'reused prefix'}
										<a class="group-setup" href={resolve(`${group.rows[0].path}#test-conditions`)}
											>Test setup ↗</a
										></th
									></tr
								>
								{#each group.rows as row (row.id)}<tr
										><th scope="row"
											><a href={resolve(row.path)}>{row.scenario}</a><span class="cell-detail"
												>{row.campaign} · {row.date}</span
											></th
										><td>{row.context}</td><td>{row.cache}</td><td
											>{row.powerWattsPerGpu} W / GPU<span class="cell-detail"
												>P2P {row.peerAccess.toLowerCase()}</span
											></td
										><td class="numeric emphasis">{formatRate(row.prefill)}</td></tr
									>{/each}</tbody
							>
						{/each}
					</table>
				</div>
			{:else}
				<div class="empty-results">
					<h3>No measurements match these filters.</h3>
					<p>
						Try another study, context or cache state. An empty result is not a failed model run.
					</p>
					<button type="button" class="reset" onclick={resetFilters}
						>Show all prefill extracts in this configuration</button
					>
				</div>
			{/if}
			<p class="table-note">
				Groups organize the recorded conditions; a rate order alone does not establish an effect.
				Use each study’s controls, repetitions and limits to interpret a difference.
			</p>
		</section>

		<aside class="evidence-note" aria-labelledby="evidence-heading">
			<h2 id="evidence-heading">What can you reproduce from these files?</h2>
			<p>
				The public aggregate CSVs let you inspect the displayed values and reconstruct the figures.
				They do not include frozen requests, the runner, per-repeat measurements or exact model and
				container pins needed to rerun the campaigns or recalculate their paired effects.
			</p>
			<a href={asset('/editorial/benchmarks/configuration-evidence.json')} download
				>Download the configuration &amp; evidence manifest</a
			>
		</aside>

		<section class="chapter" aria-labelledby="reading-heading">
			<h2 id="reading-heading">Reading a text-inference result.</h2>
			<div class="decision-list">
				<div>
					<h3>Prefill / processing the input</h3>
					<p>
						New input tokens divided by native prefill time. A cached prefix reduces the new work,
						so its nominal context length is not the numerator.
					</p>
				</div>
				<div>
					<h3>Decode / generating the answer</h3>
					<p>
						Generated tokens after the first, divided by native decode time. A fixed-length
						generation test measures throughput, not answer quality.
					</p>
				</div>
				<div>
					<h3>TTFT / waiting for the start</h3>
					<p>
						Client time to the first token. Useful for understanding the wait, but separate from
						first useful content and total request time.
					</p>
				</div>
			</div>
		</section>
	{/if}
</div>

<style>
	.study-conditions {
		display: grid;
		gap: 0.35rem;
		margin-top: 1rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--line);
		font: 0.72rem/1.7 var(--mono);
	}
	.study-conditions a {
		margin-top: 0.25rem;
		font: 0.78rem/1.6 var(--sans);
	}
	.group-setup {
		margin-left: 1rem;
		font: 0.72rem/1.6 var(--sans);
		white-space: nowrap;
	}
	.catalogue-header {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 3rem;
		align-items: end;
	}
	.catalogue-header .benchmark-title {
		margin-bottom: 0;
	}
	.benchmark-title em {
		color: var(--accent);
		font-weight: 400;
	}
	.header-note p {
		max-width: 47ch;
		color: var(--muted);
		font-size: 1.03rem;
		line-height: 1.85;
	}
	.header-note a {
		display: inline-block;
		margin-top: 1.2rem;
		font: 0.75rem/1.7 var(--mono);
	}
	.catalogue {
		padding-top: 1.8rem;
	}
	.section-label {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
	}
	.section-label h2,
	.path-label {
		color: var(--gold);
		font: 0.7rem/1.6 var(--mono);
		letter-spacing: 0.04em;
	}
	.section-label > span,
	.section-label > a {
		font: 0.7rem/1.6 var(--mono);
		color: var(--muted);
	}
	.modality-list {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.7rem;
		margin-top: 1rem;
	}
	.modality-list a {
		display: flex;
		flex-direction: column;
		position: relative;
		min-width: 0;
		padding: 1.1rem 0.9rem;
		border: 1px solid var(--line);
		text-decoration: none;
		background: #10171d;
	}
	.modality-list a[aria-current='true'] {
		border-color: var(--accent);
		background: #132424;
	}
	.modality-list a:hover {
		background: #1a242c;
	}
	.modality-name {
		color: var(--ink);
		font: 400 1.1rem/1.4 var(--serif);
	}
	.modality-task {
		margin-top: 0.5rem;
		color: var(--muted);
		font-size: 0.72rem;
		line-height: 1.5;
	}
	.coverage {
		padding-top: 1rem;
		margin-top: auto;
		color: var(--muted);
		font: 0.6rem/1.6 var(--mono);
	}
	.coverage.measured {
		color: var(--accent);
	}
	.configuration-path {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		margin-top: 1.7rem;
		border-left: 2px solid var(--accent);
		background: linear-gradient(100deg, #91e6df09, transparent 70%);
	}
	.configuration-path > div {
		min-width: 0;
		padding: 1.25rem 1.5rem;
	}
	.configuration-path > div + div {
		border-left: 1px solid var(--line);
	}
	.configuration-path .path-label {
		display: block;
		margin-bottom: 0.6rem;
	}
	.configuration-path h2 {
		font: 400 clamp(1.5rem, 2.4vw, 2.2rem)/1.3 var(--serif);
	}
	.configuration-path strong {
		font: 400 1.6rem/1.3 var(--serif);
	}
	.configuration-path p {
		margin-top: 0.55rem;
		color: var(--muted);
		font-size: 0.75rem;
	}
	.configuration-path .engine-version {
		font-family: var(--mono);
		overflow-wrap: anywhere;
	}
	.configuration-footnote {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 2rem;
		justify-content: space-between;
		padding: 0.85rem 1.5rem;
		border-block: 1px solid var(--line);
		color: var(--muted);
		font: 0.67rem/1.6 var(--mono);
	}
	.configuration-note {
		max-width: 95ch;
		margin-top: 0.9rem;
		color: var(--muted);
		font-size: 0.78rem;
		line-height: 1.8;
	}
	.metric-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem 1.5rem;
		margin-top: 1.2rem;
		font-size: 0.82rem;
	}
	.comparison-note {
		max-width: 95ch;
		margin-top: 1.6rem;
		padding-left: 1rem;
		border-left: 2px solid var(--gold);
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.8;
	}
	.comparison-note strong {
		color: var(--ink);
	}
	.evidence-note {
		margin-top: 2.5rem;
		padding-block: 1.4rem;
		border-block: 1px solid var(--line);
	}
	.evidence-note h2 {
		font: 400 1.4rem/1.4 var(--serif);
	}
	.evidence-note p {
		max-width: 90ch;
		margin-block: 0.8rem;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.8;
	}
	.evidence-note a {
		font-size: 0.82rem;
	}
	.studies-section {
		margin-top: 2.5rem;
	}
	.study-context {
		max-width: 90ch;
		margin-top: 0.8rem;
		color: var(--muted);
		font-size: 0.86rem;
		line-height: 1.8;
	}
	.study-directory {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
		margin-top: 1.4rem;
	}
	.study-directory article {
		border-top: 1px solid var(--gold);
		padding-top: 1.2rem;
	}
	.study-directory h3 {
		font: 400 1.3rem/1.4 var(--serif);
	}
	.study-directory h3 a {
		color: var(--ink);
		text-decoration: none;
	}
	.study-directory h3 a:hover {
		color: var(--accent);
	}
	.study-directory h3 span {
		color: var(--accent);
		font-size: 0.9rem;
	}
	.study-question {
		margin-top: 0.6rem;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.7;
	}
	.study-directory .study-number {
		margin-top: 1.3rem;
		color: var(--accent);
		font: 400 clamp(1.65rem, 2.5vw, 2.2rem)/1.2 var(--serif);
	}
	.study-number span {
		display: block;
		margin-top: 0.6rem;
		color: var(--ink);
		font: 0.7rem/1.6 var(--mono);
	}
	.study-limit {
		margin-top: 0.8rem;
		color: var(--muted);
		font-size: 0.78rem;
		line-height: 1.8;
	}
	.unmeasured {
		margin-top: 1.8rem;
		padding: 2rem 1.6rem;
		border-left: 2px solid var(--violet);
		background: linear-gradient(100deg, #b8a0df09, transparent);
	}
	.unmeasured h2 {
		margin-top: 0.6rem;
		font: 400 2rem/1.3 var(--serif);
	}
	.unmeasured > p:not(.path-label) {
		max-width: 65ch;
		margin-top: 1rem;
		color: var(--muted);
	}
	.unmeasured a {
		display: inline-block;
		margin-top: 1.3rem;
		font-size: 0.85rem;
	}
	.filters {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		margin-top: 1.6rem;
		padding-block: 1.25rem;
		border-block: 1px solid var(--line);
	}
	.filters label {
		display: grid;
		gap: 0.45rem;
		font: 0.72rem/1.6 var(--mono);
		color: var(--muted);
	}
	select {
		width: 100%;
		min-width: 0;
		min-height: 2.75rem;
		padding: 0.65rem 1.5rem 0.65rem 0.65rem;
		border: 1px solid var(--line);
		border-radius: 2px;
		background: var(--paper);
		color: var(--ink);
		font: 0.8rem/1.5 var(--sans);
	}
	.results-status {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-top: 0.5rem;
		color: var(--muted);
		font: 0.75rem/1.6 var(--mono);
	}
	.reset {
		min-height: 2.75rem;
		padding: 0.5rem 0;
		border: 0;
		background: transparent;
		color: var(--accent);
		font: inherit;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.reset:disabled {
		color: var(--muted);
		opacity: 0.55;
		cursor: default;
	}
	.cell-detail {
		display: block;
		margin-top: 0.35rem;
		color: var(--muted);
		font: 0.7rem/1.6 var(--sans);
	}
	.data-table tbody th {
		min-width: 19rem;
	}
	.data-table .comparison-group th {
		padding-block: 0.85rem;
		border-top: 1px solid var(--gold);
		background: #91e6df06;
		color: var(--gold);
		font: 0.7rem/1.6 var(--mono);
	}
	.data-table tbody th a {
		color: var(--ink);
		text-decoration: none;
	}
	.data-table tbody th a:hover {
		text-decoration: underline;
	}
	.empty-results {
		padding: 2rem 0;
		border-bottom: 1px solid var(--line);
	}
	.empty-results h3 {
		font: 500 1rem/1.5 var(--sans);
	}
	.empty-results p {
		max-width: 65ch;
		margin-top: 0.7rem;
		color: var(--muted);
		font-size: 0.9rem;
		line-height: 1.75;
	}
	.empty-results .reset {
		margin-top: 0.5rem;
		font-size: 0.85rem;
	}
	@media (max-width: 60rem) {
		.catalogue-header {
			grid-template-columns: 1fr;
			gap: 1.4rem;
		}
		.modality-list {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.configuration-path > div {
			padding: 1rem;
		}
	}
	@media (max-width: 40rem) {
		.modality-list {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.modality-list a {
			padding: 0.85rem;
		}
		.section-label {
			flex-wrap: wrap;
			gap: 0.4rem;
		}
		.configuration-path {
			grid-template-columns: 1fr 1fr;
		}
		.configuration-path .path-model {
			grid-column: 1/-1;
			border-bottom: 1px solid var(--line);
		}
		.configuration-path > div:nth-child(2) {
			border-left: 0;
		}
		.configuration-path strong {
			font-size: 1.3rem;
		}
		.configuration-footnote {
			padding-inline: 1rem;
		}
		.study-directory,
		.filters {
			grid-template-columns: 1fr;
		}
		.study-directory {
			gap: 1.5rem;
		}
		select {
			font-size: 1rem;
		}
	}
</style>

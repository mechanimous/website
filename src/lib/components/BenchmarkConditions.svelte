<script lang="ts">
	import { resolve } from '$app/paths';
	import { benchmarkConditions, type BenchmarkStudyId } from '$lib/editorial/benchmark-conditions';
	let { study }: { study: BenchmarkStudyId } = $props();
	const conditions = $derived(benchmarkConditions[study]);
</script>

<section class="test-conditions" id="test-conditions" aria-labelledby="test-conditions-heading">
	<div class="conditions-heading">
		<h2 id="test-conditions-heading">Test conditions</h2>
		<span>Power limits &amp; unlocks during this campaign</span>
	</div>
	<dl>
		<div>
			<dt>Power limit · per GPU</dt>
			<dd>
				<strong>{conditions.power}</strong>
				<p>{conditions.powerDetail}</p>
			</dd>
		</div>
		<div>
			<dt><a href={resolve('/build/tweaks/rtx-3090-p2p')}>P2P transport ↗</a></dt>
			<dd>
				<strong>{conditions.peerAccess}</strong>
				<p>{conditions.peerDetail}</p>
			</dd>
		</div>
		<div>
			<dt><a href={resolve('/build/tweaks/rtx-3090-rebar')}>ReBAR &amp; VBIOS ↗</a></dt>
			<dd>
				<strong>{conditions.firmware.value}</strong>
				<p>{conditions.firmware.detail}</p>
			</dd>
		</div>
	</dl>
	<p class="changed"><span>What changed</span> {conditions.changed}</p>
	<p class="cooling">
		The upper Strix had already been <a href={resolve('/build/tweaks/rtx-3090-repad')}
			>repadded and repasted on 27 August</a
		>. {conditions.cooling}
	</p>
</section>

<style>
	.test-conditions {
		margin-top: 1.8rem;
		padding: 1.3rem 1.4rem;
		border-block: 1px solid var(--line);
		border-top-color: var(--gold);
		background: linear-gradient(110deg, #91e6df06, transparent);
		scroll-margin-top: 5rem;
	}
	.conditions-heading {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.4rem 1.5rem;
	}
	h2 {
		font: 500 0.8rem/1.5 var(--mono);
		color: var(--gold);
	}
	.conditions-heading > span {
		color: var(--muted);
		font-size: 0.75rem;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.7rem;
		margin: 1.25rem 0;
	}
	dt {
		font: 0.72rem/1.6 var(--mono);
		color: var(--muted);
	}
	dt a {
		color: inherit;
		text-decoration: none;
	}
	dt a:hover {
		color: var(--accent);
		text-decoration: underline;
	}
	dd {
		margin: 0.5rem 0 0;
	}
	strong {
		display: block;
		font: 500 1rem/1.5 var(--sans);
		color: var(--ink);
	}
	dd p,
	.cooling {
		margin-top: 0.5rem;
		color: var(--muted);
		font-size: 0.78rem;
		line-height: 1.75;
	}
	.changed {
		padding-top: 1rem;
		border-top: 1px solid var(--line);
		font-size: 0.82rem;
		line-height: 1.7;
	}
	.changed span {
		margin-right: 0.7rem;
		color: var(--gold);
		font: 0.68rem/1.7 var(--mono);
	}
	@media (max-width: 45rem) {
		.test-conditions {
			padding-inline: 1rem;
		}
		dl {
			grid-template-columns: 1fr;
			gap: 1.2rem;
		}
	}
</style>

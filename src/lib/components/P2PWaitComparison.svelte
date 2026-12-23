<script lang="ts">
	import { resolve } from '$app/paths';
	import { p2pFirstToken, p2pResults, formatChange } from '$lib/editorial/benchmarks';
	let context = $state('64K');
	const result = $derived(p2pFirstToken.find((row) => row.context === context) ?? p2pFirstToken[2]);
	const paired = $derived(
		p2pResults.find((row) => row.id === `cold-${context.toLowerCase()}`) ?? p2pResults[2]
	);
	const arms = $derived([
		{ id: 'B1', label: 'P2P off', seconds: result.before },
		{ id: 'C', label: 'P2P on', seconds: result.enabled },
		{ id: 'B2', label: 'P2P off again', seconds: result.after }
	]);
	const lowerDifference = $derived(Math.min(result.before, result.after) - result.enabled);
	const upperDifference = $derived(Math.max(result.before, result.after) - result.enabled);
</script>

<div class="wait-comparison" id="first-token-comparison">
	<div class="comparison-heading">
		<div>
			<p class="eyebrow">The wait before the answer</p>
			<h3>Choose a cold prompt size.</h3>
		</div>
		<fieldset>
			<legend>Cold prompt size</legend>
			{#each p2pFirstToken as row (row.context)}
				<label class={['context-option', { selected: context === row.context }]}>
					<input type="radio" name="p2p-context" value={row.context} bind:group={context} />
					<span>{row.context}</span>
				</label>
			{/each}
		</fieldset>
	</div>
	<p class="metric-caption">Client time to first token · seconds · lower is better</p>
	<p class="test-caption">
		250 W per GPU in every arm · same patched driver &amp; ReBAR/VBIOS · <a
			href={resolve('/benchmarks/rtx-3090-p2p#test-conditions')}>test conditions</a
		>
	</p>
	<dl class="arm-comparison" aria-label="First-token medians in chronological arm order">
		{#each arms as arm (arm.id)}
			<div class={['arm', { enabled: arm.id === 'C' }]}>
				<dt><span>{arm.id}</span> {arm.label}</dt>
				<dd>
					<span class="bar-track" aria-hidden="true"
						><span class="bar" style:width={`${(arm.seconds / 60) * 100}%`}></span></span
					>
					<strong>{arm.seconds.toFixed(2)} <span>s</span></strong>
				</dd>
			</div>
		{/each}
	</dl>
	<div class="axis" aria-hidden="true"><span>0 s</span><span>30 s</span><span>60 s</span></div>
	<p class="wait-result" role="status" aria-live="polite">
		At cold {result.context}, the P2P-on median was
		<strong>{lowerDifference.toFixed(2)}–{upperDifference.toFixed(2)} seconds lower</strong> than the
		two off-arm medians.
	</p>
	<dl class="paired-effects">
		<div>
			<dt>Paired prefill effect</dt>
			<dd>{formatChange(paired.prefillChange)}</dd>
		</div>
		<div>
			<dt>Paired decode effect</dt>
			<dd>{formatChange(paired.decodeChange)}</dd>
		</div>
		<div>
			<dt>Matched repetitions</dt>
			<dd>{paired.n} triplets</dd>
		</div>
	</dl>
	<p class="comparison-note">
		The seconds above are separate arm medians. The percentage effects come from matched repetitions
		against both controls; they are not recalculated from those medians. This is the wait for the
		first token, not the full answer.
	</p>
</div>

<style>
	.test-caption {
		margin-top: 0.4rem;
		font-size: 0.75rem;
		line-height: 1.7;
		color: var(--muted);
	}
	.wait-comparison {
		margin-top: 2rem;
		padding: 1.6rem;
		border: 1px solid var(--line);
		border-top-color: var(--gold);
		background: #91e6df05;
	}
	.comparison-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}
	h3 {
		margin-top: 0.45rem;
		font: 400 1.5rem/1.3 var(--serif);
	}
	fieldset {
		display: flex;
		border: 0;
		padding: 0;
		margin: 0;
		gap: 0.3rem;
		flex-shrink: 0;
	}
	legend {
		margin-bottom: 0.4rem;
		font: 0.68rem/1.5 var(--mono);
		color: var(--muted);
	}
	.context-option {
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		min-width: 3.2rem;
		min-height: 2.75rem;
		border: 1px solid var(--line);
		color: var(--muted);
		cursor: pointer;
		font: 0.8rem/1.5 var(--mono);
	}
	.context-option.selected {
		color: var(--accent);
		border-color: var(--accent);
		background: #91e6df10;
	}
	.context-option:focus-within {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}
	input {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	.metric-caption {
		margin-top: 1.5rem;
		color: var(--muted);
		font: 0.72rem/1.6 var(--mono);
	}
	.arm-comparison {
		margin: 1rem 0 0;
	}
	.arm {
		display: grid;
		grid-template-columns: 10rem minmax(0, 1fr);
		align-items: center;
		gap: 1rem;
		padding-block: 0.7rem;
	}
	dt {
		font: 0.8rem/1.6 var(--sans);
	}
	.arm dt > span {
		color: var(--gold);
		margin-right: 0.5rem;
		font-family: var(--mono);
	}
	.arm dd {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 5.7rem;
		gap: 1rem;
		align-items: center;
		margin: 0;
	}
	.bar-track {
		display: block;
		height: 0.7rem;
		background: #9ebdcc0d;
	}
	.bar {
		display: block;
		height: 100%;
		background: var(--diagram-line);
	}
	.enabled .bar {
		background: var(--accent);
	}
	.arm strong {
		text-align: right;
		font: 400 1.3rem/1.4 var(--serif);
		font-variant-numeric: tabular-nums;
	}
	.arm strong > span {
		color: var(--muted);
		font: 0.75rem/1 var(--mono);
	}
	.enabled strong {
		color: var(--accent);
	}
	.axis {
		margin: 0.3rem 6.7rem 0 11rem;
		display: flex;
		justify-content: space-between;
		border-top: 1px solid var(--line);
		padding-top: 0.35rem;
		color: var(--muted);
		font: 0.6rem/1.5 var(--mono);
	}
	.wait-result {
		margin-top: 1.5rem;
		color: var(--muted);
		font-size: 0.9rem;
		line-height: 1.8;
	}
	.wait-result strong {
		color: var(--ink);
		font-weight: 500;
	}
	.paired-effects {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2.5rem;
		margin: 1.3rem 0 0;
		padding-top: 1rem;
		border-top: 1px solid var(--line);
	}
	.paired-effects dt {
		color: var(--muted);
		font: 0.68rem/1.6 var(--mono);
	}
	.paired-effects dd {
		margin: 0.3rem 0 0;
		color: var(--ink);
		font: 400 1.25rem/1.5 var(--serif);
	}
	.comparison-note {
		margin-top: 1.2rem;
		max-width: 90ch;
		color: var(--muted);
		font-size: 0.78rem;
		line-height: 1.8;
	}
	@media (max-width: 40rem) {
		.wait-comparison {
			padding: 1.1rem;
		}
		.comparison-heading {
			flex-direction: column;
			align-items: start;
			gap: 1rem;
		}
		.arm {
			grid-template-columns: 1fr;
			gap: 0.35rem;
		}
		.arm dd {
			grid-template-columns: minmax(0, 1fr) 4.5rem;
			gap: 0.7rem;
		}
		.axis {
			margin-left: 0;
			margin-right: 5.2rem;
		}
		.arm strong {
			font-size: 1.15rem;
		}
		.paired-effects {
			gap: 0.8rem 1.4rem;
		}
	}
</style>

<script lang="ts">
	import Citation from './Citation.svelte';

	// Months since the ChatGPT preview. Height is an illustration, not a capability score.
	const tasks = [
		{ month: 0, date: '2022-11', year: '2022', source: 'chatgpt', task: 'Finish a sentence.' },
		{
			month: 30,
			date: '2025-05',
			year: '2025',
			source: 'codex',
			task: 'Fix a bug and run the tests.'
		},
		{
			month: 46,
			date: '2026-09',
			year: '2026',
			source: 'navier',
			task: 'Propose a solution to a Millennium Prize Problem.'
		},
		{
			month: 58,
			date: '2027-09',
			year: 'Sep 2027',
			source: 'agent4',
			task: 'A year’s worth of progress in AI research.'
		}
	] as const;
	const end = tasks.at(-1)!.month;
	const split = tasks.at(-2)!.month;
	const rise = (month: number) => Math.expm1((3.35 * month) / end) / Math.expm1(3.35);
	const points = Array.from({ length: end + 1 }, (_, m) => [
		Math.round((1000 * m) / end),
		Math.round(500 * (1 - rise(m)) * 10) / 10
	]);
	const solid = 'M' + points.slice(0, split + 1).join(' ');
	const projected = 'M' + points.slice(split).join(' ');
</script>

<figure
	id="task-curve"
	aria-label="Examples of AI tasks from 2022 to 2026 and a scenario for September 2027"
>
	<div class="plot">
		<svg aria-hidden="true" viewBox="0 0 1000 500" preserveAspectRatio="none">
			<defs>
				<linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
					<stop stop-color="#982509" stop-opacity=".2" />
					<stop offset="1" stop-color="#982509" stop-opacity="0" />
				</linearGradient>
			</defs>
			<path d={projected + 'V500 H' + points[split][0] + 'Z'} fill="url(#wash)" />
			<path d={solid} class="line" />
			<path d={projected} class="line scenario" />
		</svg>
		{#each tasks as point (point.date)}
			<div
				class={['point', { future: point.source === 'agent4' }]}
				style:left={(100 * point.month) / end + '%'}
				style:bottom={100 * rise(point.month) + '%'}
			>
				<div class="label">
					<Citation source={point.source}>
						<time datetime={point.date}>{point.year}</time>
						{#if point.source === 'agent4'}
							<small>AI 2027 scenario</small>
							<b>300,000 copies of one AI.</b>
							<span>{point.task} <em>Every week.</em></span>
						{:else}
							<span>{point.task}</span>
						{/if}
					</Citation>
				</div>
			</div>
		{/each}
	</div>
	<figcaption>Illustrative curve</figcaption>
</figure>

<style>
	#task-curve {
		--red: #7b210e;
		--width: min(81vw, 1010px);
		width: var(--width);
		margin: clamp(215px, 26svh, 295px) auto 0;
		scroll-margin-top: clamp(185px, 20svh, 240px);
		font-variant-numeric: lining-nums;
		text-align: right;
	}
	.plot {
		position: relative;
		height: clamp(360px, 40vw, 530px);
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.line {
		fill: none;
		stroke: #1a1b1e;
		stroke-width: 2;
		vector-effect: non-scaling-stroke;
	}
	.scenario {
		stroke: var(--red);
		stroke-width: 2.5;
		stroke-dasharray: 6 6;
	}
	.point {
		position: absolute;
		width: 0;
		height: 0;
	}
	.point::before {
		content: '';
		display: block;
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: currentColor;
		transform: translate(-50%, -50%);
	}
	.label {
		position: absolute;
		right: 12px;
		bottom: 17px;
		width: max-content;
		max-width: calc(var(--width) * 0.32);
	}
	.point:first-of-type .label {
		left: -4px;
		right: auto;
		text-align: left;
	}
	.point:nth-of-type(2) .label {
		max-width: calc(var(--width) * 0.26);
	}
	.label :global(a.citation) {
		display: block;
		text-decoration: none;
	}
	.label :global(a.citation:is(:hover, :focus-visible)) {
		color: #591504;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.15em;
	}
	time {
		font: 475 clamp(32px, 3.75vw, 59px)/1 var(--serif);
		letter-spacing: -0.046em;
	}
	span {
		display: block;
		margin-top: 0.32em;
		font: 450 clamp(16px, 1.5vw, 22px)/1.23 var(--sans);
		letter-spacing: -0.017em;
		text-wrap: balance;
	}
	.future {
		color: var(--red);
	}
	.future::before {
		background: #b6b6b4;
		border: 2px solid currentColor;
		box-shadow: 0 0 0 7px #7b210e20;
	}
	.future .label {
		top: 0;
		transform: translateY(-57%);
		bottom: auto;
		right: calc(var(--width) * 0.11);
		max-width: calc(var(--width) * 0.76);
	}
	.future small {
		display: inline-block;
		margin-left: 0.85em;
		font: 535 clamp(13px, 1.1vw, 17px)/1.2 var(--sans);
	}
	.future b {
		display: block;
		color: #242323;
		font: 520 clamp(16px, 1.45vw, 22px)/1.2 var(--sans);
		letter-spacing: -0.015em;
		margin-top: 0.65em;
	}
	.future span {
		max-width: 27ch;
		font: 460 clamp(28px, 3.1vw, 48px)/1.04 var(--serif);
		letter-spacing: -0.033em;
		color: #17181a;
	}
	.future em {
		display: block;
		color: var(--red);
	}
	figcaption {
		margin-top: 1em;
		color: #3f4143;
		font: 445 clamp(12px, 1vw, 15px)/1.2 var(--sans);
	}
	@media (max-width: 760px) {
		#task-curve {
			--width: 85vw;
			margin-top: 135px;
			scroll-margin-top: 105px;
		}
		.plot {
			height: clamp(490px, 62svh, 515px);
		}
		.label,
		.point:nth-of-type(2) .label {
			max-width: 38vw;
			right: 9px;
			bottom: 11px;
		}
		.point:first-of-type .label {
			top: 14px;
			bottom: auto;
			max-width: 51vw;
		}
		.point:nth-of-type(3) .label {
			max-width: 61vw;
		}
		.future .label {
			right: 12vw;
			max-width: 74vw;
			top: -66px;
			transform: none;
		}
		.future small {
			display: block;
			margin: 0.25em 0 0;
		}
		.future span {
			font-size: clamp(25px, 6.7vw, 35px);
		}
		figcaption {
			margin-top: 26px;
			padding-bottom: 42px;
		}
	}
</style>

<script lang="ts">
	import { asset } from '$app/paths';
	import Citation from './Citation.svelte';
	import { manuscripts } from './manuscripts';

	let read = $state(false);

	/** Play the completion once, when the line itself is visible. */
	function complete(verse: HTMLElement) {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.intersectionRatio < 0.9) return;
				read = true;
				observer.disconnect();
			},
			{ threshold: 0.9 }
		);
		observer.observe(verse);
		return () => observer.disconnect();
	}

	// One mark per day, with both announcement dates included.
	const days = Array.from({ length: 74 }, (_, day) => day);
</script>

<section class="measure" id="sentence" data-scene="memory">
	<blockquote data-read={read} {@attach complete}>
		In the beginning <span class="ending">was the <em><span>Word.</span></em></span>
	</blockquote>
	<img
		class="creation"
		src={asset('/doom/creation.webp')}
		width="2172"
		height="724"
		alt="A human hand and a mechanical hand reach toward each other, their fingertips almost touching."
	/>
	<div class="wrap">
		<h2>We started <em>small.</em></h2>
		<p>In 2022, we asked <Citation source="chatgpt">ChatGPT</Citation> to finish a sentence.</p>
	</div>
</section>
<section class="proofs" id="proofs">
	<div class="wrap">
		<h2>
			By 2026, we were asking AI to finish <em>what generations of mathematicians had started.</em>
		</h2>
		<div class="interval" data-scene="years">
			<div class="event">
				<time datetime="2026-09-08">8 September 2026</time>
				<h3><Citation source="navier">Navier–Stokes</Citation></h3>
				<span>OpenAI · <Citation source="review">Review</Citation></span>
			</div>
			<div class="ruler" aria-hidden="true">
				{#each days as day (day)}<i class={{ week: day % 7 === 0 }}></i>{/each}
			</div>
			<div class="event">
				<time datetime="2026-11-20">20 November 2026</time>
				<h3><Citation source="riemann">Riemann Hypothesis</Citation></h3>
				<span>Levent Alpöge &amp; Claude</span>
			</div>
		</div>
		<p class="conclusion">
			<Citation source="prizes">Two Millennium Prize Problems.</Citation><br />Two proposed proofs.<br
			/><em>Announced 73 days apart.</em>
		</p>
	</div>
</section>
<section id="manuscripts" class="collection">
	<div class="desk">
		<canvas aria-hidden="true" {@attach manuscripts}></canvas>
		<div class="copy">
			<p>By December 2026, OpenAI had released</p>
			<h2>
				<Citation source="math"><span>756</span> manuscripts<br /><em>written by AI.</em></Citation>
			</h2>
			<p>Researchers gave the model about 4,000 math problems.</p>
		</div>
	</div>
</section>

<style>
	.measure,
	.proofs,
	.collection {
		text-align: center;
		font-variant-numeric: lining-nums;
	}
	.measure {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 5svh 0 8svh;
		background: linear-gradient(#faf9f5, #f3f1eb);
		overflow: clip;
	}
	.measure h2,
	.proofs h2,
	.collection h2 {
		margin: 0;
	}
	blockquote {
		margin: 0;
		font: 440 min(6.9vw, 10.2svh)/1.01 var(--serif);
		letter-spacing: -0.042em;
		z-index: 1;
	}
	.ending {
		white-space: nowrap;
	}
	.creation {
		display: block;
		width: 100%;
		height: auto;
		margin-block: 2svh 0.3svh;
		mix-blend-mode: multiply;
		transform: translateY(calc((0.5 - var(--pass)) * 6%));
	}
	.measure .wrap {
		position: relative;
	}
	.measure h2 {
		font-size: clamp(35px, min(5vw, 7.3svh), 90px);
	}
	.measure .wrap p,
	.copy p {
		font: 415 clamp(17px, 1.65vw, 28px)/1.35 var(--sans);
		letter-spacing: -0.016em;
		color: #393936;
		margin: 0.85em auto 0;
		text-wrap: balance;
	}
	blockquote em {
		display: inline-block;
		position: relative;
		color: var(--ember);
		--letters: 1;
	}
	blockquote em span {
		display: inline-block;
		clip-path: inset(-15% calc(100% - var(--letters) * 100%) -15% -3%);
	}
	blockquote em::after {
		content: '';
		position: absolute;
		top: 0.08em;
		left: calc(var(--letters) * 100% + 0.06em);
		height: 0.93em;
		width: 0.048em;
		background: #ad2a0a;
	}
	@media (prefers-reduced-motion: no-preference) {
		blockquote[data-read='false'] em {
			--letters: 0;
		}
		blockquote[data-read='true'] em {
			animation: write 0.58s step-end 0.7s backwards;
		}
		blockquote em::after {
			animation: blink 0.76s step-end infinite;
		}
	}
	@keyframes write {
		0% {
			--letters: 0;
		}
		25% {
			--letters: 0.39;
		}
		42% {
			--letters: 0.56;
		}
		62% {
			--letters: 0.69;
		}
		78% {
			--letters: 0.9;
		}
		100% {
			--letters: 1;
		}
	}
	@keyframes blink {
		55% {
			opacity: 0;
		}
	}

	.proofs {
		padding: clamp(60px, 10svh, 148px) 0 clamp(56px, 8svh, 145px);
		background: linear-gradient(#f3f1eb, #e8e7e2 65%, #e0dfdc);
	}
	.proofs h2 {
		margin-inline: auto;
		font-size: clamp(35px, 4vw, 74px);
		max-width: 32ch;
		line-height: 1.06;
	}
	.proofs h2 em {
		color: #45413c;
	}
	.interval {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		text-align: left;
		margin: clamp(58px, 10svh, 150px) auto;
		gap: 2.8vw;
	}
	.event:last-child {
		text-align: right;
	}
	.event h3 {
		font-size: clamp(23px, 3.2vw, 54px);
		margin-block: 0.28em 0.2em;
	}
	.event span {
		display: block;
		font: 420 clamp(14px, 1.35vw, 22px)/1.4 var(--sans);
		color: #413f3c;
	}
	.event time {
		display: block;
		font: 500 clamp(11px, 0.98vw, 16px)/1.3 var(--mono);
		color: #902c13;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	.ruler {
		height: clamp(48px, 5vw, 90px);
		display: flex;
		align-items: center;
		justify-content: space-between;
		--reveal: clamp(0%, (var(--into) - 0.04) * 248%, 100%);
		clip-path: inset(0 calc(100% - var(--reveal)) 0 0);
	}
	.ruler i {
		width: 1px;
		height: 23%;
		background: #4e453b75;
	}
	.ruler .week {
		height: 52%;
		background: #352a27ac;
	}
	.ruler i:first-child,
	.ruler i:last-child {
		height: 100%;
		width: 2px;
		background: #a12a11;
	}
	.conclusion {
		font: 455 clamp(40px, 4.65vw, 89px)/1.06 var(--serif);
		letter-spacing: -0.04em;
		text-wrap: balance;
	}
	.conclusion em {
		color: #a32c13;
	}
	.collection {
		background: linear-gradient(#e0dfdc, #d6d5d3 55%, #cdced0);
		color: #161616;
	}
	.desk {
		position: relative;
		height: 100svh;
		display: grid;
		place-items: center;
	}
	.desk canvas {
		height: 100%;
		mask-image: linear-gradient(transparent, black 12%, black 88%, transparent);
	}
	.copy {
		position: relative;
		text-shadow: 0 0 0.4em #e4e3df;
		width: min(50%, 900px);
	}
	.copy p {
		font-size: clamp(16px, min(1.6vw, 2.95svh), 28px);
		max-width: 36ch;
		margin-top: 0;
	}
	.copy h2 {
		font-size: min(5.42vw, 9.5svh, 99px);
		margin: 0.34em auto 0.39em;
		line-height: 0.99;
	}
	.copy span {
		color: #a52e10;
	}
	@media (max-width: 760px) and (orientation: portrait) {
		.measure {
			min-height: 94svh;
			padding-block: 8svh;
		}
		blockquote {
			font-size: min(12.4vw, 7.9svh);
			line-height: 1.13;
		}
		.ending {
			display: block;
		}
		.creation {
			width: clamp(100%, 117svh, 151%);
			margin-block: clamp(2svh, 11svh - 10vw, 6.4svh);
			transform: translate(1.2%, calc((0.5 - var(--pass)) * 9%));
		}
		.measure h2 {
			font-size: min(10.7vw, 7.3svh);
		}
		.measure .wrap p {
			max-width: 28ch;
		}
		.proofs {
			padding: 7svh 0 5svh;
		}
		.proofs h2 {
			font-size: clamp(27px, 7.45vw, 45px);
			max-width: 21ch;
		}
		.interval {
			width: fit-content;
			grid-template-columns: 24px auto;
			grid-template-rows: 1fr 1fr;
			row-gap: 6svh;
			column-gap: 5vw;
			margin-block: 8svh;
		}
		.event,
		.event:last-child {
			grid-column: 2;
			text-align: left;
		}
		.event h3 {
			font-size: clamp(24px, 8vw, 42px);
		}
		.event time {
			font-size: clamp(10px, 2.7vw, 14px);
		}
		.ruler {
			grid-column: 1;
			grid-row: 1/3;
			flex-direction: column;
			width: 100%;
			height: 100%;
			clip-path: inset(0 0 calc(100% - var(--reveal)) 0);
		}
		.ruler i {
			height: 1px;
			width: 24%;
		}
		.ruler .week {
			height: 1px;
			width: 55%;
		}
		.ruler i:first-child,
		.ruler i:last-child {
			height: 2px;
			width: 100%;
		}
		.conclusion {
			font-size: 7.1vw;
			line-height: 1.16;
		}
		.copy {
			width: 85%;
		}
		.copy h2 {
			font-size: 10.1vw;
			margin-block: 0.6em;
		}
		.copy p {
			max-width: 24ch;
			font-size: clamp(16px, 4.4vw, 23px);
		}
	}
	@media (min-aspect-ratio: 9/5) {
		.creation {
			width: 168svh;
			mask-image: linear-gradient(90deg, transparent, black 13%, black 87%, transparent);
		}
		.measure {
			padding-block: 4svh;
		}
	}
	@media (max-height: 530px) and (orientation: landscape) {
		.measure {
			padding-block: 3svh;
		}
		.measure h2 {
			font-size: 8svh;
		}
		.measure .wrap p {
			font-size: 15px;
			margin-top: 0.5em;
		}
		.copy {
			width: 64%;
		}
		.copy p {
			font-size: 14px;
		}
		.copy h2 {
			font-size: 8.6svh;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		blockquote em::after {
			display: none;
		}
	}
</style>

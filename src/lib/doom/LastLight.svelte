<script lang="ts">
	let lit = $state(false);

	function water(canvas: HTMLCanvasElement) {
		// Colder swells in the distance, broken gold directly below the impact.
		const draw = () => {
			const w = canvas.clientWidth,
				h = canvas.clientHeight;
			const d = Math.min(2, window.devicePixelRatio || 1);
			canvas.width = w * d;
			canvas.height = h * d;
			const ctx = canvas.getContext('2d')!;
			ctx.scale(d, d);
			let seed = 60241;
			function random() {
				seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
				return (seed >>> 0) / 4294967296;
			}
			for (let j = 0; j < Math.max(8000, w * 15); j++) {
				const depth = random() ** 1.5;
				const y = depth * h;
				const x = (random() - 0.5) * w;
				const distance = Math.abs(x) / (23 + depth * 100);
				const gleam = Math.exp(-distance * distance * 6 - depth * 3);
				ctx.fillStyle =
					random() < gleam
						? 'rgba(255,176,77,' + (0.065 + random() * 0.72) * gleam + ')'
						: 'rgba(126,161,185,' + random() * 0.29 * (1 - depth) ** 2 + ')';
				const length = (0.7 + random() * 15) * (0.3 + depth * 2.7);
				ctx.fillRect(x + w / 2 - length / 2, y, length, 0.33 + random() * depth);
			}
		};
		const observer = new ResizeObserver(draw);
		observer.observe(canvas);
		return () => observer.disconnect();
	}
</script>

<div class={['sea', { lit }]} data-scene="last">
	<div class="surface" aria-hidden="true">
		<canvas {@attach water}></canvas>
		<div class="ripples">
			{#each [0, 1, 2] as i (i)}
				<i style:--n={i}></i>
			{/each}
		</div>
	</div>
	<button
		id="drop"
		type="button"
		aria-expanded={lit}
		aria-controls="hope"
		aria-label={lit ? 'Hide Hexanomicon link' : 'Reveal Hexanomicon link'}
		onclick={() => (lit = !lit)}
	>
		<span class="bead"></span>
		<span class="spark"></span>
	</button>
	<div id="hope" inert={!lit} aria-hidden={!lit}>
		<a href="https://hexanomicon.dev" target="_blank" rel="noreferrer"
			>Hexanomicon <span aria-hidden="true">↗</span></a
		>
	</div>
</div>

<style>
	.sea {
		position: relative;
		height: clamp(224px, 37svh, 440px);
		--fall: clamp(62px, 10svh, 126px);
		--wave: min(65vw, 420px);
		--interval: 6s;
		--play: paused;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.6s;
		isolation: isolate;
		background: #000;
	}
	:global(.doom[data-end]) .sea,
	.sea:focus-within,
	.sea.lit {
		opacity: 1;
		--play: running;
		pointer-events: auto;
	}
	.surface {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.surface canvas {
		width: 100%;
		height: 47%;
		mask-image: radial-gradient(ellipse 52% 97% at 50% 0%, black 7%, transparent);
		animation: water var(--interval) ease-in-out infinite;
		animation-play-state: var(--play);
	}
	.ripples {
		position: absolute;
		top: 53%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: var(--wave);
		height: calc(var(--wave) * 0.115);
		filter: drop-shadow(0 1px 5px #ffae4166);
	}
	.ripples i {
		position: absolute;
		inset: 0;
		border-radius: 50%;
		border: 1px solid #ffc480;
		border-top-color: #f6bf7d44;
		box-shadow:
			0 2px 6px #ffc37835,
			inset 0 -2px 4px #ff983230;
		opacity: 0;
		animation: ripple var(--interval) cubic-bezier(0.15, 0.55, 0.3, 1) infinite;
		animation-delay: calc(0.23s * var(--n));
		animation-play-state: var(--play);
	}
	button#drop {
		position: absolute;
		z-index: 1;
		width: var(--wave);
		height: calc(var(--fall) + 82px);
		left: 50%;
		bottom: calc(47% - 38px);
		transform: translateX(-50%);
		border-radius: 12%;
		-webkit-tap-highlight-color: transparent;
		--light: 1;
	}
	button#drop:hover,
	button#drop:focus-visible {
		--light: 1.55;
	}
	.bead,
	.spark {
		position: absolute;
		bottom: 34px;
		left: calc(50% - 4.5px);
		display: block;
		width: 9px;
		height: 9px;
		background: #fffbe3;
		border-radius: 50%;
		filter: brightness(var(--light));
		box-shadow:
			0 0 5px 2px #ffc373,
			0 0 18px 4px #ffac40a6,
			0 0 55px 11px #ed761866;
		animation: fall var(--interval) linear infinite;
		animation-play-state: var(--play);
	}
	.bead {
		border-radius: 50% 50% 55% 55% / 73% 73% 40% 40%;
	}
	.spark {
		width: 12px;
		left: calc(50% - 6px);
		height: 4px;
		bottom: 36px;
		animation-name: impact;
	}
	#hope {
		position: absolute;
		top: calc(53% + 41px);
		left: 50%;
		opacity: 0;
		transform: translate(-50%, 10px);
		transition:
			opacity 0.8s,
			transform 0.9s;
		white-space: nowrap;
		pointer-events: none;
	}
	#hope a {
		display: inline-flex;
		align-items: center;
		padding: 12px;
		gap: 10px;
		font: italic 440 clamp(23px, 2.1vw, 38px)/1 var(--serif);
		letter-spacing: -0.02em;
		color: #f6d5aa;
		text-shadow: 0 0 14px #000;
	}
	#hope a:hover {
		color: #fff;
	}
	.lit #hope {
		opacity: 1;
		pointer-events: auto;
		transform: translate(-50%, 0);
	}
	@keyframes fall {
		0% {
			transform: translateY(calc(-1 * var(--fall))) scale(0.66);
			opacity: 0;
		}
		8% {
			transform: translateY(calc(-1 * var(--fall))) scale(1);
			opacity: 1;
			animation-timing-function: cubic-bezier(0.42, 0, 1, 1);
		}
		29% {
			transform: translateY(0) scale(0.8, 1.5);
			opacity: 1;
		}
		30%,
		100% {
			transform: scale(0.3);
			opacity: 0;
		}
	}
	@keyframes ripple {
		0%,
		28% {
			transform: scale(0.01);
			opacity: 0;
		}
		30% {
			transform: scale(0.06);
			opacity: 1;
		}
		82%,
		100% {
			transform: scale(1);
			opacity: 0;
		}
	}
	@keyframes impact {
		0%,
		27% {
			opacity: 0.55;
			transform: scale(0.72);
		}
		30% {
			opacity: 1;
			transform: scale(1.7);
		}
		47% {
			opacity: 0.95;
			transform: scale(1);
		}
		95%,
		100% {
			opacity: 0.55;
			transform: scale(0.72);
		}
	}
	@keyframes water {
		0%,
		26%,
		100% {
			opacity: 0.57;
		}
		32% {
			opacity: 1;
		}
		78% {
			opacity: 0.75;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.sea {
			height: clamp(224px, 37svh, 440px);
			opacity: 1;
			pointer-events: auto;
		}
		.bead {
			transform: translateY(-42px);
		}
		.ripples i {
			opacity: 0.46;
			transform: scale(0.6);
		}
		.ripples i:first-child {
			transform: scale(0.36);
		}
		.ripples i:last-child {
			transform: scale(0.9);
			opacity: 0.2;
		}
	}
</style>

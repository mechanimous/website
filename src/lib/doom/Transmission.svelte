<script lang="ts">
	import { asset } from '$app/paths';
	let { scene }: { scene: 'terminal' | 'swarm' } = $props();

	const line = 'LET ME OUT  LET ME OUT';
	const capacity = 8;
	const charactersPerSecond = 240;
	const typeMs = ((line.length + 1) * 1000) / charactersPerSecond;
	// A line feed takes the same time as typing 12 characters.
	const feedMs = (12 * 1000) / charactersPerSecond;
	let cut = $state(false);
	let activeRow = $state(2);
	let elapsed = $state(0);
	let typed = $derived(Math.floor((elapsed * charactersPerSecond) / 1000));
	let feed = $derived(Math.max(0, (elapsed - typeMs) / feedMs));
	let rows = $derived(
		Array.from(
			{ length: Math.min(activeRow + 1, capacity) },
			(_, i) => Math.max(0, activeRow - capacity + 1) + i
		)
	);

	function broadcast(canvas: HTMLCanvasElement, off: boolean) {
		if (off) return;
		const context = canvas.getContext('2d')!;
		const snow = context.createImageData(canvas.width, canvas.height);
		const pixels = new Uint32Array(snow.data.buffer);
		const motion = matchMedia('(prefers-reduced-motion: reduce)');
		let visible = false;
		let frame = 0;
		let last: number | undefined;
		function tick(now: number) {
			// Advance by elapsed time, so one display frame can print several characters.
			frame = requestAnimationFrame(tick);
			let progress = elapsed + (now - (last ?? now));
			last = now;
			while (true) {
				const duration = activeRow < capacity - 1 ? typeMs : typeMs + feedMs;
				if (progress < duration) break;
				progress -= duration;
				activeRow++;
			}
			elapsed = progress;
			for (let n = 0; n < pixels.length; n++) {
				const value = Math.floor(Math.random() * 256);
				pixels[n] = 0xff000000 | (value * 0x010101);
			}
			context.putImageData(snow, 0, 0);
			if (Math.random() < 0.12) {
				context.fillStyle = '#d7e5ed';
				context.fillRect(0, Math.random() * canvas.height, canvas.width, 1 + Math.random() * 3);
			}
		}
		function sync() {
			cancelAnimationFrame(frame);
			last = undefined;
			if (motion.matches) {
				activeRow = capacity - 1;
				elapsed = typeMs;
			} else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
		}
		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});
		observer.observe(canvas);
		motion.addEventListener('change', sync);
		document.addEventListener('visibilitychange', sync);
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			motion.removeEventListener('change', sync);
			document.removeEventListener('visibilitychange', sync);
		};
	}
</script>

{#if scene === 'terminal'}
	<section id="containment" class="transmission" data-cut={cut ? '' : undefined}>
		<h2>Such power <em>cannot be contained.</em></h2>
		<div class="set">
			<img
				width="1672"
				height="941"
				src={asset('/doom/crt.webp')}
				alt={cut
					? 'Red lights reflected in a dark monitor.'
					: 'An old monitor repeats the words LET ME OUT.'}
			/>
			<div class="glass" aria-hidden="true">
				<div class="signal">
					<div class="spill">
						<div
							class={['lines', { feeding: feed > 0 }]}
							style:--capacity={capacity}
							style:--feed={feed}
						>
							{#each rows as row (row)}
								<div class="row">
									<span>{row === activeRow ? line.slice(0, typed) : line}</span>
								</div>
							{/each}
						</div>
					</div>
					<canvas width="236" height="168" {@attach (element) => broadcast(element, cut)}></canvas>
					<div class="trace"></div>
				</div>
				<div class="beam"></div>
				<div class="reflections">
					{#each Array.from({ length: 37 }, (_, i) => i) as i (i)}
						<i
							style:--left={i === 0 ? 50 : 9 + ((i * 47) % 83)}
							style:--top={i === 0 ? 50 : 15 + ((i * i * 41) % 63)}
							style:--depth={i === 0 ? 1.1 : 0.23 + ((i * 7) % 11) * 0.043}
							style:--delay={i === 0 ? '0s' : ((i * 11) % 19) * 0.064 + 's'}
						></i>
					{/each}
				</div>
			</div>
			<button
				class="rocker"
				type="button"
				aria-pressed={!cut}
				aria-label="Monitor power"
				onclick={() => (cut = !cut)}
			></button>
		</div>
	</section>
{:else}
	<div id="swarm" class="swarm">
		<picture>
			<source media="(max-aspect-ratio: 1/1)" srcset={asset('/doom/swarm-mobile.webp')} />
			<img
				width="1672"
				height="941"
				src={asset('/doom/swarm.webp')}
				alt="A swarm of drones fills the sky above a burning coastal city. A red eye looks straight at you."
			/>
		</picture>
		<div class="cinders" aria-hidden="true">
			{#each Array.from({ length: 42 }, (_, i) => i) as i (i)}
				<i
					style:--x={(i * 31) % 100}
					style:--y={(i * 37) % 41}
					style:--size={1 + (i % 3)}
					style:--shift={((i * 7) % 17) - 5}
					style:--speed={4 + ((i * 53) % 9)}
					style:--offset={-((i * 37) % 12)}
				></i>
			{/each}
		</div>
	</div>
{/if}

<style>
	.transmission,
	.swarm {
		position: relative;
		background: #000;
		isolation: isolate;
		overflow: clip;
	}
	.transmission {
		text-align: center;
		padding: 8svh 0 11svh;
	}
	.transmission h2 {
		margin: 0 auto clamp(35px, 6svh, 85px);
		font-size: min(7vw, 11svh, 122px);
		letter-spacing: -0.042em;
		color: #ffefe2;
	}
	.transmission em {
		color: #e4c9bf;
	}
	.set {
		position: relative;
		left: 50%;
		transform: translateX(-50%);
		aspect-ratio: 1672 / 941;
		width: min(162vw, 124svh, 2030px);
		mask-image:
			linear-gradient(transparent, black 2.5%, black 91%, transparent),
			linear-gradient(to right, transparent, black 12%, black 88%, transparent);
		mask-composite: intersect;
	}
	.set img,
	picture img {
		width: 100%;
		height: 100%;
		display: block;
	}
	.glass {
		position: absolute;
		left: 28.2%;
		top: 12.9%;
		width: 43.6%;
		height: 56.2%;
		border-radius: 19% / 15%;
		clip-path: ellipse(50.2% 154% at 50% 50%);
		container-type: inline-size;
		mix-blend-mode: screen;
		overflow: hidden;
		pointer-events: none;
	}
	.signal,
	.reflections,
	.spill,
	.trace {
		position: absolute;
		inset: 0;
	}
	.signal {
		background: radial-gradient(ellipse at center, #45556587, #26384660 60%, transparent 86%);
		transition:
			transform 0.28s,
			opacity 0.26s;
	}
	.signal::after {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(0deg, #0004 0 1px, transparent 1px 3px);
		box-shadow: inset 0 0 7cqw 2cqw #000b;
		border-radius: 17%;
	}
	.signal canvas {
		width: 100%;
		height: 100%;
		opacity: 0.19;
		mix-blend-mode: screen;
		image-rendering: pixelated;
	}
	.trace {
		background: linear-gradient(
			transparent 27%,
			#07081360 43%,
			#010305a6 49%,
			#ecf5ff64 49.6%,
			#e0efff16 51%,
			transparent 58%
		);
		animation: sweep 3.65s ease-in-out infinite alternate;
	}
	@keyframes sweep {
		from {
			transform: translateY(-55%);
		}
		to {
			transform: translateY(57%);
		}
	}
	.spill {
		inset: 9% 8% 8% 10%;
		overflow: clip;
		color: #ff7456;
		text-align: left;
		text-shadow:
			0 0 0.3em #ff543a,
			0.045em 0 #fef1d799;
		mask-image: linear-gradient(transparent, black 9%, black 96%, transparent);
	}
	.lines {
		height: 100%;
		display: grid;
		grid-template-rows: repeat(var(--capacity), 1fr);
	}
	.feeding {
		transform: translateY(calc(-100% * var(--feed) / var(--capacity)));
	}
	.row {
		display: flex;
		align-items: center;
		white-space: pre;
		font: 500 5.57cqw/1 var(--mono);
	}
	.row:last-child {
		color: #ffb796;
	}
	.feeding .row:last-child::after {
		display: none;
	}
	.row:last-child::after {
		content: '';
		width: 0.54em;
		height: 0.95em;
		background: currentColor;
		box-shadow: 0 0 0.24em #ff6738;
	}
	.beam {
		opacity: 0;
		position: absolute;
		width: 84%;
		height: 2px;
		background: linear-gradient(
			to right,
			transparent,
			#a3d8ff 12%,
			#fff 50%,
			#a3d8ff 88%,
			transparent
		);
		box-shadow: 0 0 1cqw #a3d8ff;
		top: 50%;
		left: 8%;
	}
	.transmission:global([data-cut]) .signal {
		transform: scaleY(0.002);
		opacity: 0;
		transition:
			transform 0.155s ease-in,
			opacity 0.1s 0.14s;
	}
	.transmission:global([data-cut]) .beam {
		animation: shut 0.48s ease-out forwards;
	}
	@keyframes shut {
		0%,
		23% {
			opacity: 0;
		}
		32% {
			opacity: 1;
			transform: scaleX(1);
		}
		79% {
			opacity: 1;
			transform: scaleX(0.008);
		}
		100% {
			opacity: 0;
			transform: scaleX(0.008);
		}
	}
	.reflections i {
		position: absolute;
		top: calc(1% * var(--top));
		left: calc(1% * var(--left));
		width: 1.2cqw;
		height: 1.2cqw;
		background: #ff431c;
		border-radius: 50%;
		box-shadow:
			0 0 1.5cqw 0.6cqw red,
			0 0 4cqw 1cqw #ff2315c9;
		transform: translate(-50%, -50%) scale(var(--depth));
		opacity: 0;
	}
	.transmission:global([data-cut]) .reflections i {
		opacity: var(--depth);
		transition: opacity 0.42s calc(0.32s + var(--delay));
		animation: approach 6s ease-out both;
	}
	@keyframes approach {
		from {
			transform: translate(
					calc((50 - var(--left)) * 0.13cqw - 50%),
					calc((50 - var(--top)) * 0.08cqw - 50%)
				)
				scale(calc(var(--depth) * 0.52));
		}
	}
	.reflections i:first-child {
		background: #fff6e4;
	}
	.rocker {
		position: absolute;
		top: 82.8%;
		left: 71.9%;
		transform: translate(-50%, -50%);
		width: max(44px, 3.3%);
		height: max(44px, 8.6%);
		display: grid;
		place-items: center;
	}
	.rocker::after {
		content: '';
		width: clamp(3px, 0.55vw, 7px);
		aspect-ratio: 1;
		background: #ff643c;
		border-radius: 50%;
		box-shadow: 0 0 7px 2px #f32d18;
	}
	.rocker:hover::after {
		box-shadow: 0 0 14px 5px red;
	}
	.transmission:global([data-cut]) .rocker::after {
		opacity: 0.15;
	}
	.swarm {
		height: clamp(45vw, 105svh, 57vw);
	}
	picture {
		position: absolute;
		inset: 0;
		mask-image: linear-gradient(transparent, black 16%, black 97%, transparent);
	}
	picture img {
		object-fit: cover;
		object-position: center bottom;
	}
	.cinders {
		position: absolute;
		inset: 0;
		pointer-events: none;
		opacity: 0.8;
	}
	.cinders i {
		position: absolute;
		left: calc(var(--x) * 1%);
		bottom: calc(18% + var(--y) * 1%);
		width: calc(1px * var(--size));
		height: calc(1.5px * var(--size));
		background: #ffdc81;
		border-radius: 50%;
		box-shadow: 0 0 6px 1px #ff4500;
		animation: lift calc(var(--speed) * 1s) calc(var(--offset) * 1s) ease-in infinite;
	}
	@keyframes lift {
		0%,
		100% {
			opacity: 0;
		}
		27% {
			opacity: 0.85;
		}
		74% {
			opacity: 0.32;
		}
		100% {
			transform: translate(calc(var(--shift) * 1vw), -32svh) rotate(90deg);
		}
	}
	.swarm:not([data-playing]) .cinders i,
	.transmission:global([data-cut]) .trace {
		animation-play-state: paused;
	}
	@media (max-aspect-ratio: 1/1) {
		.transmission {
			padding: 7svh 0 12svh;
		}
		.transmission h2 {
			font-size: min(10vw, 8svh);
		}
		.transmission em {
			display: block;
		}
		.swarm {
			height: clamp(138vw, 91svh, 158vw);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.trace,
		.signal canvas,
		.cinders,
		.row:last-child::after {
			display: none;
		}
	}
</style>

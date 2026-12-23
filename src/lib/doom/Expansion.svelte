<script lang="ts">
	// A still, tilted spiral between the two changes of scale.
	function galaxy(canvas: HTMLCanvasElement) {
		const ctx = canvas.getContext('2d')!;
		function draw() {
			const w = canvas.clientWidth,
				h = canvas.clientHeight;
			if (!w || !h) return;
			const ratio = Math.min(devicePixelRatio, 2);
			canvas.width = w * ratio;
			canvas.height = h * ratio;
			ctx.scale(ratio, ratio);
			let seed = 2027;
			function random() {
				seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
				return seed / 4294967296;
			}
			for (let n = 0; n < (w * h) / 420; n++) {
				const size = 0.35 + 1.15 * random() ** 6;
				ctx.fillStyle = '#ede7de';
				ctx.globalAlpha = 0.1 + 0.68 * random() ** 3;
				ctx.fillRect(w * random(), h * random(), size, size);
			}
			ctx.translate(w / 2, h / 2);
			ctx.rotate(-0.18);
			const radius = Math.min(w * 0.47, h * 0.65);
			ctx.globalCompositeOperation = 'lighter';
			ctx.scale(radius, radius * 0.28);
			const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
			glow.addColorStop(0, '#ffdcc8');
			glow.addColorStop(0.055, '#da967a94');
			glow.addColorStop(0.26, '#b46f632b');
			glow.addColorStop(1, '#40293800');
			ctx.globalAlpha = 0.8;
			ctx.fillStyle = glow;
			ctx.fillRect(-1, -1, 2, 2);
			for (let i = 0; i < 21500; i++) {
				const r = random() ** 1.4;
				const angle = 6 * Math.log(1 + r * 2.8) + ((i % 3) * Math.PI * 2) / 3 + random() ** 2 * 1.6;
				const spread = 0.12 + 0.2 * r;
				const x = r * Math.cos(angle) + spread * (random() - random());
				const y = r * Math.sin(angle) + spread * (random() - random());
				const size = (0.3 + random() ** 4) / radius;
				ctx.fillStyle = r < 0.24 || random() < 0.48 ? '#ffd0aa' : '#a9b5de';
				ctx.globalAlpha = (0.12 + 0.62 * random() ** 3) * (1 - r);
				ctx.fillRect(x, y, size, size / 0.28);
			}
		}
		const observer = new ResizeObserver(draw);
		observer.observe(canvas);
		return () => observer.disconnect();
	}
</script>

<div class="expansion" id="expansion">
	<p class="earth">It took the Earth apart <em>to build more of itself.</em></p>
	<div class="cosmos">
		<canvas aria-hidden="true" {@attach galaxy}></canvas>
		<p>Beyond our solar system.</p>
		<p>Beyond our galaxy.</p>
	</div>
	<p class="endless"><em>Endlessly expanding…</em></p>
	<div class="task" data-scene="task">
		<p>Still working on the task we gave it.</p>
		<blockquote>“Make money”</blockquote>
	</div>
</div>

<style>
	.expansion {
		position: relative;
		margin-top: -6vw;
		/* Leave a full black frame even when the mobile browser chrome recedes. */
		padding-bottom: 115lvh;
		font: 435 clamp(31px, 4.1vw, 78px)/1.07 var(--serif);
		letter-spacing: -0.037em;
		text-wrap: balance;
	}
	.earth em {
		display: block;
		color: #ff9976;
	}
	.cosmos {
		position: relative;
		padding-block: clamp(92px, 17svh, 240px);
		font-size: 0.79em;
	}
	.cosmos canvas {
		height: 100%;
		mask-image: linear-gradient(transparent, black 27%, black 70%, transparent);
	}
	.cosmos p {
		position: relative;
		text-shadow: 0 0 18px black;
	}
	.cosmos p + p {
		margin-top: clamp(195px, min(34vw, 48svh), 540px);
		font-size: 1.14em;
	}
	.endless {
		font-size: 1.22em;
		color: #ffa787;
	}
	.task {
		margin: clamp(140px, 30svh, 450px) auto 0;
		width: 90%;
		font-size: 0.76em;
		color: #e9ded1;
	}
	blockquote {
		margin: 1.55em auto 0;
		font: 500 clamp(26px, 3.35vw, 60px)/1.1 var(--mono);
		letter-spacing: -0.045em;
		color: #ff896a;
		text-shadow: 0 0 0.7em #ff482550;
	}
	@media (max-width: 760px) {
		.expansion {
			font-size: 9vw;
			margin-top: -12vw;
		}
		.endless {
			font-size: 1.05em;
		}
		.cosmos {
			font-size: 0.82em;
		}
	}
</style>

/** Draw the December 2026 archive as one sheet per manuscript, released by scrolling. */
const total = 756;
const expressions = [
	'∫ f(x) dx',
	'∂u/∂t + ∇p',
	'ζ(s) = Σ n⁻ˢ',
	'lim  aₙ / bₙ',
	'∇ · u = 0',
	'Σ λᵢvᵢ'
];

/** Compose one small illustrative typeset sheet. The paragraphs are ink marks, not paper excerpts. */
function sheet(index: number, random: () => number): HTMLCanvasElement {
	const page = document.createElement('canvas');
	page.width = 124;
	page.height = 168;
	const ctx = page.getContext('2d')!;
	ctx.shadowColor = '#20190f55';
	ctx.shadowOffsetY = 4;
	ctx.shadowBlur = 7;
	ctx.fillStyle = ['#fffefa', '#fbf9f4', '#eeeae3'][index % 3];
	ctx.fillRect(6, 6, 112, 154);
	ctx.shadowColor = 'transparent';
	ctx.fillStyle = '#2c2927';
	ctx.fillRect(28, 21, 68, 3.5);
	ctx.fillRect(45, 28, 34, 1.4);
	ctx.font = 'italic 10px Georgia, serif';
	ctx.textAlign = 'center';
	for (let y = 39; y < 148; y += 3.8) {
		if (random() < 0.108) {
			ctx.fillStyle = index % 6 ? '#3d3936' : '#932e19';
			ctx.fillText(expressions[Math.floor(random() * expressions.length)], 62, y + 5);
			y += 10;
		} else {
			const lineEnd = random() < 0.13 ? 55 + random() * 36 : 105;
			for (let x = 19; x < lineEnd; x += 2) {
				const length = Math.min(3 + random() * 11, lineEnd - x);
				ctx.fillStyle = random() < 0.6 ? '#4c4a49' : '#84817e';
				ctx.fillRect(x, y, length, 1.55);
				x += length;
			}
		}
	}
	return page;
}

/** The pages spread as the canvas enters the viewport and travel with the document. */
export function manuscripts(canvas: HTMLCanvasElement): () => void {
	const scene = canvas.closest('section')!;
	const ctx = canvas.getContext('2d')!;
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
	let seed = 193;
	const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
	const stack = Array.from({ length: total }, (_, i) => ({
		radius: Math.sqrt((i + 1) / total),
		angle: i * Math.PI * (3 - Math.sqrt(5)),
		turn: (random() - 0.5) * 1.25,
		depth: random(),
		start: random() * 0.55 + (0.2 * i) / total
	})).sort((a, b) => a.depth - b.depth);
	let pages: HTMLCanvasElement[] = [];
	let frame = 0;
	let prior = -1;
	function draw() {
		frame = 0;
		const rect = scene.getBoundingClientRect();
		const w = canvas.clientWidth,
			h = canvas.clientHeight;
		if (!w || !h || rect.top > innerHeight || rect.bottom < 0) return;
		const ratio = Math.min(2, window.devicePixelRatio || 1);
		const t = reduced.matches ? 1 : Math.max(0, Math.min(1, (0.94 * h - rect.top) / (0.9 * h)));
		if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
			canvas.width = Math.round(w * ratio);
			canvas.height = Math.round(h * ratio);
			ctx.scale(ratio, ratio);
		} else if (t === prior) return;
		prior = t;
		if (!pages.length) pages = Array.from({ length: 18 }, (_, i) => sheet(i, random));
		ctx.clearRect(0, 0, w, h);
		const unit = Math.sqrt((w * h) / total);
		for (const [i, paper] of stack.entries()) {
			const progress = Math.min(1, (t - paper.start) * 4);
			if (progress <= 0) continue;
			const spread = 1 - (1 - progress) ** 3;
			const a = paper.angle + (1 - spread) * 0.58;
			const radius = (0.23 + paper.radius * 0.49) * spread;
			const x = Math.cos(a) * radius;
			const y = Math.sin(a) * radius;
			const size = unit * (1.1 + paper.depth ** 5 * 2.35) * spread;
			ctx.save();
			ctx.translate((0.5 + x) * w, (0.5 + y) * h);
			ctx.rotate(paper.turn - (1 - spread) * 1.35);
			ctx.globalAlpha = (0.32 + 0.68 * paper.depth) * spread;
			ctx.drawImage(pages[i % pages.length], -size / 2, -size * 0.68, size, size * 1.36);
			ctx.restore();
		}
		ctx.save();
		ctx.scale(w, h);
		const light = ctx.createRadialGradient(0.5, 0.5, 0.08, 0.5, 0.5, 0.48);
		light.addColorStop(0, '#e5e4dfff');
		light.addColorStop(w < h ? 0.56 : 0.36, '#e5e4dfeb');
		light.addColorStop(1, '#e5e4df00');
		ctx.fillStyle = light;
		ctx.fillRect(0, 0, 1, 1);
		ctx.restore();
	}

	function queue() {
		if (!frame) frame = requestAnimationFrame(draw);
	}
	const size = new ResizeObserver(queue);
	size.observe(canvas);
	window.addEventListener('scroll', queue, { passive: true });
	reduced.addEventListener('change', queue);
	return () => {
		size.disconnect();
		cancelAnimationFrame(frame);
		window.removeEventListener('scroll', queue);
		reduced.removeEventListener('change', queue);
	};
}

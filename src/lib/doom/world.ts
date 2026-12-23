// Each canvas is painted once per size. The compositor handles the scroll motion.
function rng(seed: number) {
	return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0), (seed >>> 0) / 4294967296);
}

function surface(node: HTMLCanvasElement) {
	const ratio = Math.min(2, window.devicePixelRatio || 1);
	const w = node.clientWidth,
		h = node.clientHeight;
	node.width = Math.round(w * ratio);
	node.height = Math.round(h * ratio);
	const c = node.getContext('2d')!;
	c.scale(ratio, ratio);
	return { c, w, h };
}

function ridge(w: number, seed: number) {
	const rnd = rng(seed);
	const values = new Float32Array(w + 1);
	for (let k = 1; k <= 11; k++) {
		const length = Math.pow(2, k);
		let from = rnd(),
			to = rnd(),
			j = 0;
		for (let i = 0; i <= w; i++) {
			const v = (i / w) * length;
			while (Math.floor(v) > j) {
				from = to;
				to = rnd();
				j++;
			}
			values[i] += (from + (to - from) * (v - j) - 0.5) * Math.pow(0.55, k - 1);
		}
	}
	return values;
}

function mountains(node: HTMLCanvasElement) {
	const { c, w, h } = surface(node);
	if (!w || !h) return;
	const narrow = matchMedia('(max-width: 760px) and (orientation:portrait)').matches;
	const target = narrow && node.dataset.horizon !== 'right' ? 0.5 : 0.702;
	const at = Math.round(target * w);
	const rnd = rng(613);
	const skyline = 0.56;
	for (let z = 0; z < 6; z++) {
		const d = ridge(w, 15 + z * 154);
		const yAt = (x: number) => {
			const t = x / w;
			if (z === 5) {
				const slope = Math.min(1, Math.abs(t - target) * 5.5);
				return (skyline + 0.067 + slope * 0.17 + (d[x] - d[at]) * 0.12) * h;
			}
			return (0.55 + 0.038 * z + (d[x] - 0.11) * 0.295 - Math.abs(t - target) * 0.28) * h;
		};
		c.beginPath();
		c.moveTo(0, h);
		for (let i = 0; i <= w; i++) c.lineTo(i, yAt(i));
		c.lineTo(w, h);
		c.closePath();
		const mix = c.createLinearGradient(0, 0, w, 0);
		const light = [222, 201, 175, 135, 97, 30][z];
		const tone = (n: number) => 'rgb(' + (n + 4) + ',' + (n + 3) + ',' + (n + 1) + ')';
		mix.addColorStop(0, tone(light * 0.52 + 117));
		mix.addColorStop(target, tone(light));
		mix.addColorStop(1, tone(light * 0.89 + 29));
		c.fillStyle = mix;
		c.fill();
		c.save();
		c.clip();
		for (let j = 0; j < w * 3; j++) {
			const x = Math.floor(rnd() * w),
				y = yAt(x);
			const slope = yAt(Math.min(w, x + 6)) - y;
			const amount =
				(1 - Math.min(1, Math.abs(x / w - target) * 1.8)) *
				(slope * (x > at ? -1 : 1) > 0 ? 1 : 0.2);
			c.fillStyle = 'rgba(0,1,7,' + (0.028 + rnd() * 0.11) + ')';
			c.beginPath();
			c.moveTo(x, y);
			c.lineTo(x + rnd() * 3, y);
			c.lineTo(x + Math.sin((10 * x) / w + z) * h * 0.1, y + rnd() * h * 0.21);
			c.fill();
			if (z === 5 || rnd() < 0.5) {
				c.fillStyle = 'rgba(255,245,225,' + rnd() * 0.28 * amount + ')';
				c.fillRect(x, y + Math.pow(rnd(), 4) * 0.14 * h, 1, 1);
			}
		}
		c.restore();
	}
	const shade = c.createLinearGradient(0, h * 0.55, 0, h * 0.99);
	shade.addColorStop(0, 'rgba(250,249,245,0)');
	shade.addColorStop(0.24, 'rgba(250,249,245,.25)');
	shade.addColorStop(0.73, 'rgba(250,249,245,.94)');
	shade.addColorStop(1, '#faf9f5');
	c.fillStyle = shade;
	c.fillRect(0, 0, w, h);
	// A single observer on the ridge, lit from behind.
	const height = Math.min(Math.max(28, h * 0.134), 62);
	c.save();
	c.translate(at, h * (skyline + 0.067) + 2);
	c.scale(height / 60, height / 60);
	c.fillStyle = '#060509';
	c.strokeStyle = '#ffae725b';
	c.lineWidth = 0.68;
	const body = new Path2D(
		'M-5 0L-4 -21L-9 -21L-7 -36L-7 -29L-8 -27L-10 -27L-8 -44Q-7 -49 -2 -50L-3 -54Q-4 -60 0 -60Q5 -60 3 -54L2 -50Q9 -49 9 -41L10 -27L8 -26L6 -34L8 -20L4 -21L6 0H2L0 -18L-2 0Z'
	);
	c.fill(body);
	c.stroke(body);
	c.restore();
}

export function paint(node: HTMLCanvasElement) {
	const observer = new ResizeObserver(() => mountains(node));
	observer.observe(node);
	return () => observer.disconnect();
}

// Scenes stay in normal document flow as the reader scrolls.
export function follow(article: HTMLElement) {
	const sections = Array.from(article.querySelectorAll<HTMLElement>('[data-scene]'));
	const task = sections.findIndex((scene) => scene.dataset.scene === 'task');
	const water = sections.findIndex((scene) => scene.dataset.scene === 'last');
	const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const clamp = (a: number) => Math.max(0, Math.min(1, a));
	let frame = 0;
	function draw() {
		frame = 0;
		const h = window.innerHeight;
		const bounds = sections.map((el) => el.getBoundingClientRect());
		for (const [index, el] of sections.entries()) {
			const box = bounds[index];
			if (box.top > h * 1.28 || box.bottom < -h * 0.28) continue;
			const value = clamp((h - box.top) / (box.height + h));
			const into = clamp((h * 0.94 - box.top) / h);
			const phase = clamp(-box.top / box.height);
			el.style.setProperty('--pass', motion.matches ? '0.5' : value.toFixed(4));
			el.style.setProperty('--into', motion.matches ? '1' : into.toFixed(4));
			el.style.setProperty('--out', motion.matches ? '0' : phase.toFixed(4));
		}
		// Fade the reading bar at the last instruction. The drop has its own cue.
		article.style.setProperty('--black', String(clamp((h - bounds[task].top) / (h * 0.2))));
		article.toggleAttribute('data-end', bounds[water].top <= h);
		article.style.setProperty(
			'--progress',
			String(clamp(-bounds[0].top / (article.offsetHeight - h)))
		);
	}
	function queue() {
		if (!frame) frame = requestAnimationFrame(draw);
	}
	const playback = new IntersectionObserver(
		(entries) => {
			for (const entry of entries)
				entry.target.toggleAttribute('data-playing', entry.isIntersecting);
		},
		{ rootMargin: '20%' }
	);
	for (const element of article.querySelectorAll('#swarm')) playback.observe(element);
	const size = new ResizeObserver(queue);
	size.observe(article);
	window.addEventListener('scroll', queue, { passive: true });
	window.addEventListener('resize', queue);
	motion.addEventListener('change', queue);
	draw();
	return () => {
		if (frame) cancelAnimationFrame(frame);
		playback.disconnect();
		size.disconnect();
		window.removeEventListener('scroll', queue);
		window.removeEventListener('resize', queue);
		motion.removeEventListener('change', queue);
	};
}

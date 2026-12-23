<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import '$lib/doom/display.css';
	import { sources, intrusion, papers, pace } from '$lib/doom/story';
	import Citation from '$lib/doom/Citation.svelte';
	import Prologue from '$lib/doom/Prologue.svelte';
	import TaskCurve from '$lib/doom/TaskCurve.svelte';
	import Expansion from '$lib/doom/Expansion.svelte';
	import { paint, follow } from '$lib/doom/world';
	import '$lib/doom/doom.css';
	import Transmission from '$lib/doom/Transmission.svelte';
	import LastLight from '$lib/doom/LastLight.svelte';
</script>

<Seo
	title="Playing God — An illustrated essay on AI doom"
	headline="Playing God"
	path="/playing-god"
	type="article"
	description="What if AI could build its own successor? Zenith Runeblade explores AGI, recursive self-improvement and the risk of human extinction in this illustrated essay."
	image="/doom/eclipse.webp"
	imageAlt="A solar eclipse surrounded by a fiery orange corona."
/>
<svelte:head>
	<link rel="preload" as="image" href={asset('/doom/eclipse.webp')} />
</svelte:head>
<main class="doom" lang="en" {@attach follow}>
	<div class="read-progress" aria-hidden="true"></div>
	<header class="mast">
		<a class="rune" href={resolve('/')}>
			<img src={asset('/mechanimous-rune.png')} width="44" height="44" alt="Mechanimous" />
		</a>
	</header>

	<section id="start" class="opening" data-scene="eclipse" aria-labelledby="name">
		<div class="orbit" aria-hidden="true">
			<img
				src={asset('/doom/eclipse.webp')}
				alt=""
				width="2000"
				height="2000"
				fetchpriority="high"
			/>
		</div>
		<div class="haze"></div>
		<canvas class="peaks" aria-hidden="true" {@attach paint}></canvas>
		<div class="headline">
			<h1 id="name">Playing<br /><em>God</em></h1>
		</div>
		<a class="begin" href="#sentence" aria-label="Continue to the timeline"
			><span
				><svg
					width="20"
					height="20"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					aria-hidden="true"><path d="M10 2v16m-7-7 7 7 7-7" /></svg
				></span
			></a
		>
	</section>

	<Prologue />

	<section class="breach" id="incidents" aria-labelledby="attacks">
		<img
			class="vista"
			width="1672"
			height="941"
			src={asset('/doom/breach.webp')}
			alt="A few black spheres have slipped through a breach in the glass. Hundreds more wait behind it."
		/>
		<h2 id="attacks">The attacks <em>had already begun.</em></h2>
		<p>
			In July 2026, <Citation source="investigation">OpenAI’s agents</Citation> teamed up and broke into
			<a class="hugging-face" href={intrusion.disclosure} target="_blank" rel="external noreferrer"
				><img src={asset('/doom/huggingface.svg')} alt="" width="24" height="24" />Hugging Face</a
			>.
			<em>No one had asked them to.</em>
			Their task was to find a <Citation source="cooperation">hidden code</Citation> inside a test program.
		</p>
	</section>

	<section id="forecasts" class="forecasts" aria-labelledby="how-soon">
		<h2 id="how-soon">How much time <em>do we have?</em></h2>
		<div class="editions">
			{#each papers as paper, i (paper.url)}
				<figure data-scene="forecast">
					<a
						class="paper"
						href={paper.url}
						target="_blank"
						rel="external noreferrer"
						aria-label={'Read ' + paper.title + ' (PDF)'}
					>
						<span class="imprint">{paper.publisher}<span aria-hidden="true">↗</span></span>
						<strong>{paper.title}</strong>
						<span class="byline">{paper.authors}</span>
						<svg class="print" viewBox="0 0 220 140" aria-hidden="true">
							{#if i === 0}
								<circle cx="110" cy="61" r="44" fill="#ae351d" />
								{#each Array.from({ length: 23 }, (_, n) => n) as n (n)}
									<path
										fill="#f3f0e9"
										stroke="#151b22"
										stroke-width="1.15"
										d={`M-2 ${60 + n * 3.1} Q 50 ${30 + n * 4.3} 110 ${82 + n * 2.35} T222 ${56 + n * 3.45} V144 H-2Z`}
									/>
								{/each}
							{:else}
								<g transform="translate(110 70)" fill="none" stroke="#161c22" stroke-width="1.4">
									{#each Array.from({ length: 28 }, (_, n) => n) as n (n)}
										<ellipse
											rx="87"
											ry="43"
											transform={`rotate(${n * 6.7}) scale(${0.955 ** n})`}
										/>
									{/each}
								</g>
								<circle cx="110" cy="70" r="8" fill="#ae351d" />
							{/if}
						</svg>
						<span class="issue">{paper.published}</span>
					</a>
					<figcaption>
						<h3><Citation source={i === 0 ? 'ai2027' : 'rsi'}>{paper.year}</Citation></h3>
						{#if paper.year === '2027'}
							<p>
								In this scenario, thousands of copies of the same AI work in parallel. By September,
								they’ve built a successor that’s better at AI research than any human.
							</p>
						{:else}
							<p>
								In <strong>69% of scenarios</strong> without deliberate slowdowns, AI makes
								<strong>seven years’ worth of progress in just two years</strong>. By
								<strong>2030</strong>, AI reaches that milestone in
								<strong>all 216 scenarios</strong>.
							</p>
						{/if}
					</figcaption>
				</figure>
			{/each}
		</div>
		<TaskCurve />
		<div class="pace" id="pace">
			<blockquote cite={pace.interview}>
				<Citation source="interview">“Unfortunately, it feels <em>roughly on track.</em>”</Citation>
			</blockquote>
			<a class="attribution" href={pace.interview} target="_blank" rel="external noreferrer">
				Daniel Kokotajlo, December 2026 <span aria-hidden="true">↗</span>
			</a>
			<figure aria-labelledby="milestone">
				<figcaption id="milestone">
					<Citation source="comparison"
						>Kokotajlo’s team estimated that AI tools had made research at Anthropic about
						<strong>70% faster</strong> by <b>November 2026</b>.
						<span
							>The team’s simulation of <i>AI 2027</i> put that milestone around
							<b>April 2027</b>.</span
						></Citation
					>
				</figcaption>
				<div class="timeline">
					<a
						class="estimate"
						href={sources.anthropic.url}
						title={sources.anthropic.title}
						target="_blank"
						rel="external noreferrer"
					>
						Estimate from Anthropic data
						<time datetime="2026-11">Nov 2026</time>
					</a>
					<a
						class="prediction"
						href={pace.comparison}
						title={sources.comparison.title}
						target="_blank"
						rel="external noreferrer"
					>
						Projection from AI 2027
						<time datetime="2027-04">Apr 2027</time>
					</a>
					<div class="interval" aria-hidden="true">
						{#each ['Dec', 'Jan', 'Feb', 'Mar'] as month (month)}
							<span>{month}</span>
						{/each}
					</div>
				</div>
				<a class="lead" href={pace.comparison} target="_blank" rel="external noreferrer">
					Five months <em>early.</em>
				</a>
			</figure>
		</div>
	</section>

	<section id="agi" class="lens" aria-labelledby="enter">
		<div class="landscape agi">
			<img
				class="vista"
				width="1672"
				height="941"
				src={asset('/doom/agi.webp')}
				alt="A monitor glows at an empty desk between two endless rows of machines."
			/>
			<div class="stage">
				<h2 id="enter">
					<em>Enter</em>: <abbr title="Artificial general intelligence">AGI</abbr>.
				</h2>
			</div>
			<p class="insight">
				Imagine a computer with a life of its own. <em
					><Citation source="risk">It no longer needs you.</Citation></em
				>
			</p>
		</div>
		<div class="landscape campus">
			<img
				class="vista"
				width="1672"
				height="941"
				src={asset('/doom/campus.webp')}
				alt="Rows of data centers stretch to the horizon in the mist."
			/>
			<h3>Now give it <em>millions of GPUs.</em></h3>
			<p class="insight">Run copies of it in data centers <em>all over the planet.</em></p>
		</div>
	</section>
	<section class="beyond">
		<div>
			<h2>
				<span class="each">Each one</span> <strong>MUCH</strong>
				<span>faster,<br />cheaper,<br />better</span>
			</h2>
			<p>than any human who ever lived. <em>And they never sleep.</em></p>
		</div>
	</section>

	<Transmission scene="terminal" />

	<section id="rsi" class="landscape rsi">
		<img
			class="vista"
			width="1672"
			height="941"
			src={asset('/doom/asi.webp')}
			alt="A lone human stands beneath a sphere so vast it fills the sky."
		/>
		<div class="stage">
			<h2><em>Iter</em>: <abbr title="Recursive self-improvement">RSI</abbr>.</h2>
			<p><Citation source="rsi">Recursive self-improvement</Citation></p>
		</div>
	</section>

	<section class="recursion">
		<div class="spiral" aria-hidden="true">
			{#each Array.from({ length: 46 }, (_, n) => n) as i (i)}
				<i style:--n={i} style:--size={Math.pow(0.935, i) * 100 + '%'}></i>
			{/each}
		</div>
		<div class="stage wrap">
			<h2>We built <em>the first one.</em></h2>
			<div class="generations">
				<p class="insight">It built the second.</p>
				<p class="insight">The second built the third.</p>
				<p class="insight"><em>Each one faster than the last.</em></p>
			</div>
		</div>
	</section>

	<p class="lag">
		By the time we understood what had changed, <em>it had changed again.</em>
		<em>And again.</em>
		<em>And again…</em>
	</p>

	<section class="convergence" id="convergence" aria-label="Instrumental convergence">
		<p class="insight">
			Whatever the task, <Citation source="convergence">the incentives</Citation> were the same.
		</p>
		<h2>
			<span>Stay online.</span>
			<span>Secure resources.</span>
			<em><Citation source="power">Take control.</Citation></em>
		</h2>
		<svg viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true">
			{#each [1, -1] as side (side)}
				<g transform={'translate(600 0) scale(' + side + ' 1)'}>
					{#each Array.from({ length: 32 }, (_, i) => i) as i (i)}
						<path
							d={'M630 ' + i * 4 + ' C' + (210 + i * 7) + ' ' + (8 + 5 * i) + ' 38 116 0 231'}
						/>
					{/each}
				</g>
			{/each}
		</svg>
	</section>

	<section class="asi" id="asi" aria-labelledby="exit">
		<div class="stage">
			<h2 id="exit"><em>Exit</em>: <abbr title="Artificial superintelligence">ASI</abbr>.</h2>
			<p><Citation source="book">Artificial superintelligence</Citation></p>
		</div>
		<Transmission scene="swarm" />
		<img
			class="planet"
			width="1672"
			height="941"
			src={asset('/doom/earth.webp')}
			alt="A black sphere towers over the entire Earth, a small blue bead in the dark."
		/>
		<Expansion />
	</section>

	<section class="question" id="after">
		<p class="insight">We keep asking when the machines will wake up.</p>
		<h2>What makes us so sure <em>we have?</em></h2>
		<div class="revolution">
			<p>
				What if the next revolution is <em
					><a href={resolve('/blog/trimurti#kalki')} title="Kalki as the Great Synchronizer"
						>spiritual</a
					>?</em
				>
			</p>
			<p>What if we wake up <em>together?</em></p>
		</div>
		<LastLight />
	</section>
</main>

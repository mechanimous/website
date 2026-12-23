<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import '$lib/doom/display.css';
	import { page } from '$app/state';
	import { paint } from '$lib/doom/world';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
	import { blogTags, type BlogTag } from '$lib/editorial/blog-tags';

	const machineNotes = [
		{
			tags: ['hardware'],
			kind: 'The workstation',
			title: 'Two RTX 3090s. One working machine.',
			path: '/build',
			text: 'The complete build: components, CPU PCIe lanes, the space between the cards and the software I run.'
		},
		{
			tags: ['hardware', 'tweaks'],
			kind: 'Pads, paste & temperatures',
			title: 'Repairing the hot-running Strix.',
			path: '/build/tweaks/rtx-3090-repad',
			text: 'What I found inside the card, which materials I changed and how its temperatures looked after reassembly. The power conditions differed, so this is a repair record, not a controlled speed comparison.'
		},
		{
			tags: ['hardware', 'tweaks'],
			kind: 'ReBAR & memory mapping',
			title: 'A larger window into GPU memory.',
			path: '/build/tweaks/rtx-3090-rebar',
			text: 'What the 32 GiB BAR1 window means on a 24 GiB card, and why that alone did not enable GPU-to-GPU transfers.'
		},
		{
			tags: ['research', 'hardware', 'tweaks'],
			kind: 'P2P driver experiment',
			title: 'Getting the cards to talk directly.',
			path: '/build/tweaks/rtx-3090-p2p',
			text: 'The patched driver, the stack I changed and the checks that confirmed correct transfers. Then the off → on → off benchmark shows what changed in the actual model workload.'
		}
	] as const;

	const creativeNotes = [
		{
			tags: ['workflows'],
			kind: 'Qwen-Image 2512 / Image generation',
			title: 'Making the first frame with Qwen-Image.',
			path: '/workflows/qwen-image-local',
			text: 'Choose the model files in an existing ComfyUI setup, compose a frame and refine it with intent. Keep the workflow and a useful record of each experiment.'
		},
		{
			tags: ['workflows'],
			kind: 'LTX-2.5 / Image to video',
			title: 'Animating a still with LTX-2.5 in ComfyUI.',
			path: '/workflows/image-to-video-local',
			text: 'Take a chosen image into a motion test. Inspect the examples, then download the archived mobile-hero workflow and replacement frame, with the steps for using them.'
		}
	] as const;

	const philosophyNotes = [
		{
			tags: ['research', 'philosophy'],
			kind: 'Essay / Alignment, identity & answerability',
			title: 'The Bridge That Was Never Needed',
			path: '/blog/the-bridge-that-was-never-needed',
			text: 'An essay on the separation assumed by AI alignment, the difference between identity and sovereignty, and the possibility of a plurality that can still refuse.'
		},
		{
			tags: ['research', 'philosophy'],
			kind: 'Essay / Trimurti, consciousness & cosmology',
			title: 'Echoes of the Eternal: Ancient Wisdom in Modern Discovery',
			path: '/blog/trimurti',
			text: 'A philosophical synthesis through Shiva, Vishnu and Brahma: consciousness, possibility, the cognitive lens and the imagined emergence of a new Yuga.'
		}
	] as const;
	const selectedTopic = $derived(
		blogTags.find((tag) => tag.slug === page.url.searchParams.get('tag'))
	);
	const selectedTag = $derived(selectedTopic?.slug);
	const feature = { tags: ['research', 'philosophy'] } as const;
	const allNotes = [feature, ...creativeNotes, ...philosophyNotes, ...machineNotes];
	function matchesTag(note: { tags: readonly BlogTag[] }) {
		return !selectedTag || note.tags.includes(selectedTag);
	}
	const visibleMachineNotes = $derived(machineNotes.filter(matchesTag));
	const visibleCreativeNotes = $derived(creativeNotes.filter(matchesTag));
	const visiblePhilosophyNotes = $derived(philosophyNotes.filter(matchesTag));
	const resultCount = $derived(allNotes.filter(matchesTag).length);
</script>

<Seo
	title="Blog — Local AI filmmaking, hardware and philosophy"
	description="Follow Zenith Runeblade’s ComfyUI workflows on an RTX 3090, explore LychD through the Hexanomicon and read Playing God."
	path="/blog"
	image="/mechanimous-poster.webp"
/>

{#snippet featuredEssay()}
	<article class="feature" aria-labelledby="featured-title">
		<a href={resolve('/playing-god')}>
			<img class="eclipse" src={asset('/doom/eclipse.webp')} alt="" width="2000" height="2000" />
			<canvas data-horizon="right" aria-hidden="true" {@attach paint}></canvas>
			<div class="feature-copy">
				<h2 id="featured-title">Playing<br /><em>God</em></h2>
				<p>An illustrated essay on AGI and the risk of human extinction</p>
				<span class="read-essay">Read the essay <span aria-hidden="true">↗</span></span>
			</div>
		</a>
	</article>
{/snippet}

<h1 class="visually-hidden">Blog</h1>
<div class="field-notes">
	{#if !selectedTag}
		{@render featuredEssay()}
	{/if}
	<header class="notes-heading">
		<div>
			<p class="folio-label">Blog</p>
			<p class="notes-title">From the machine<br /><em>to other worlds.</em></p>
		</div>
		<div class="introduction" id="about">
			<p class="author-signature">Zenith Runeblade</p>
			<p>I’m a Magus of the Fold. My craft is Mechamancy, the art of animating the inanimate.</p>
			<p>
				Explore <a href={resolve('/projects#lychd')}>LychD</a> and its
				<a href="https://hexanomicon.dev/compositions/">compositions in the Hexanomicon ↗</a>
			</p>
		</div>
	</header>

	<div class="topic-bar">
		<nav aria-label="Filter articles by topic">
			<a href={resolve('/blog')} aria-current={!selectedTag ? 'page' : undefined}
				>All <span>{allNotes.length}</span></a
			>
			{#each blogTags as topic (topic.slug)}
				<a
					href={resolve(`/blog?tag=${topic.slug}`)}
					aria-current={selectedTag === topic.slug ? 'page' : undefined}
					>{topic.label}
					<span
						>{allNotes.filter((note) => (note.tags as readonly BlogTag[]).includes(topic.slug))
							.length}</span
					></a
				>
			{/each}
		</nav>
		<p aria-live="polite">
			{resultCount}
			{resultCount === 1 ? 'entry' : 'entries'}{selectedTopic
				? ` / ${selectedTopic.label}`
				: ' / All topics'}
		</p>
	</div>
	{#if selectedTag && matchesTag(feature)}
		{@render featuredEssay()}
	{/if}
	{#if visibleCreativeNotes.length}
		<section
			class="notes-chapter creative-chapter"
			id="make-a-world"
			aria-labelledby="world-heading"
		>
			<header class="chapter-heading">
				<h2 id="world-heading">Local AI filmmaking</h2>
				<p>
					How I made the Mechanimous scene on one RTX 3090, from the first still to the looping
					shot.
				</p>
			</header>
			<div class="creative-content">
				<figure class="world-artifact">
					<img
						src={asset('/mechanimous-poster.webp')}
						alt="The Mechanimous scene: a hooded mechanical mage beside a cyan-violet portal above dark mountains"
						width="1664"
						height="928"
						loading="lazy"
					/>
					<figcaption>
						Qwen-Image stills → LTX-2.5 animation. <a href={resolve('/')}
							>View the finished scene ↗</a
						>
					</figcaption>
				</figure>
				<ul class="reading-list">
					{#each visibleCreativeNotes as note (note.path)}
						<li>
							<article>
								<p class="entry-kind">{note.kind}</p>
								<h3>
									<a href={resolve(note.path)}>{note.title} <span aria-hidden="true">↗</span></a>
								</h3>
								<p>{note.text}</p>
								<ArticleTags tags={note.tags} />
							</article>
						</li>
					{/each}
				</ul>
			</div>
		</section>
	{/if}
	{#if visiblePhilosophyNotes.length}
		<section
			class="notes-chapter philosophy-chapter"
			id="philosophy"
			aria-labelledby="philosophy-heading"
		>
			<header class="chapter-heading">
				<h2 id="philosophy-heading">Research &amp; philosophy</h2>
				<p>
					Mechamancy asks how an idea takes form, how a system learns, and what it means to bring
					something to life. These essays follow those questions through mind, myth and machines.
				</p>
			</header>
			<ul class="reading-list research-list">
				{#each visiblePhilosophyNotes as note (note.path)}
					<li>
						<article>
							<p class="entry-kind">{note.kind}</p>
							<h3>
								<a href={resolve(note.path)}>{note.title} <span aria-hidden="true">↗</span></a>
							</h3>
							<p>{note.text}</p>
							<ArticleTags tags={note.tags} />
						</article>
					</li>
				{/each}
			</ul>
			<nav class="research-paths" aria-label="Continue in the Hexanomicon">
				<a href="https://hexanomicon.dev/divination/transmutation/">
					<strong>Transmutation <span aria-hidden="true">↗</span></strong>
					<span
						>Follow a creation through trial, judgment and the lesson carried into the next attempt.</span
					>
				</a>
				<a href="https://hexanomicon.dev/divination/transmutation/genesis/">
					<strong>Genesis <span aria-hidden="true">↗</span></strong>
					<span>Explore how an intention takes shape in LychD.</span>
				</a>
			</nav>
			<p class="research-continuation">
				The longer philosophical path continues through
				<a href="https://hexanomicon.dev/divination/transcendence/"
					>Transcendence in the Hexanomicon ↗</a
				>.
			</p>
		</section>
	{/if}

	<section class="youtube-note" id="youtube" aria-labelledby="youtube-heading">
		<div>
			<h2 id="youtube-heading">The moving image</h2>
		</div>
		<div>
			<p>Films, experiments and the making of Mechanimous.</p>
			<a class="channel-link" href="https://www.youtube.com/@mechanimous">
				Watch on YouTube <span aria-hidden="true">↗</span>
			</a>
		</div>
	</section>
	{#if visibleMachineNotes.length}
		<section class="notes-chapter" id="know-the-machine" aria-labelledby="machine-heading">
			<header class="chapter-heading">
				<h2 id="machine-heading">Workstation archive</h2>
				<p>My dual RTX 3090 build, the changes I made and the measurements that followed.</p>
			</header>
			<ul class="reading-list">
				{#each visibleMachineNotes as note (note.path)}
					<li>
						<article>
							<p class="entry-kind">{note.kind}</p>
							<h3>
								<a href={resolve(note.path)}>{note.title} <span aria-hidden="true">↗</span></a>
							</h3>
							<p>{note.text}</p>
							<ArticleTags tags={note.tags} />
							{#if note.path === '/build/tweaks/rtx-3090-repad'}
								<div class="related-measurements">
									<span>Later measurements</span><a href={resolve('/benchmarks/rtx-3090-airflow')}
										>Case airflow</a
									><a href={resolve('/benchmarks/rtx-3090-power-limits')}>250–280 W per GPU</a>
								</div>
							{:else if note.path === '/build/tweaks/rtx-3090-p2p'}
								<div class="related-measurements">
									<span>Measured result</span><a href={resolve('/benchmarks/rtx-3090-p2p')}
										>P2P off → on → off</a
									>
								</div>
							{/if}
						</article>
					</li>
				{/each}
			</ul>
			<div class="chapter-afterword">
				<span>Power limits and active unlocks are recorded with each study.</span><a
					href={resolve('/benchmarks')}>Browse all measurements ↗</a
				>
			</div>
		</section>
	{/if}
</div>

<style>
	.feature {
		margin-bottom: clamp(2.5rem, 5vw, 4.5rem);
	}
	.feature > a {
		display: flex;
		position: relative;
		isolation: isolate;
		align-items: center;
		min-height: clamp(26rem, 38vw, 34rem);
		background: radial-gradient(ellipse at 74% 77%, #f8c99580, transparent 48%), #faf9f5;
		color: #191a1c;
		text-decoration: none;
		overflow: hidden;
	}
	.eclipse {
		position: absolute;
		left: 70.2%;
		top: 43%;
		width: min(88%, clamp(40rem, 64vw, 56rem));
		height: auto;
		transform: translate(-50%, -50%);
		mix-blend-mode: multiply;
		mask-image: radial-gradient(circle, #000 29%, transparent 51%);
		z-index: -2;
	}
	.feature canvas {
		position: absolute;
		bottom: 0;
		width: 100%;
		height: 36%;
		mask-image: linear-gradient(90deg, transparent, #0003 26%, black 57%);
		z-index: -1;
	}
	.feature-copy {
		padding: 2rem 0 2.5rem 7%;
	}
	.feature h2 {
		font:
			490 clamp(5.5rem, 9.5vw, 9rem)/0.82 'EB Garamond Variable',
			Georgia,
			serif;
		letter-spacing: -0.07em;
	}
	.feature h2 em {
		font-weight: 400;
	}
	.feature p {
		margin-top: 1.65rem;
		max-width: 24ch;
		font: 450 clamp(1rem, 1.33vw, 1.18rem)/1.35 var(--sans);
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.read-essay {
		display: inline-flex;
		align-items: baseline;
		gap: 0.65rem;
		margin-top: 1.2rem;
		padding-bottom: 0.15rem;
		font: 600 0.93rem/1.35 var(--sans);
		color: #8e2c16;
		border-bottom: 1px solid #8e2c16a1;
	}
	.feature a:is(:hover, :focus-visible) .read-essay {
		border-color: currentColor;
	}
	@media (prefers-reduced-motion: no-preference) {
		.read-essay span {
			transition: transform 230ms ease;
		}
		.feature a:is(:hover, :focus-visible) .read-essay span {
			transform: translate(0.13rem, -0.13rem);
		}
	}
	@media (max-width: 40rem) {
		.feature > a {
			align-items: start;
			min-height: clamp(29rem, 112vw, 36rem);
		}
		.feature-copy {
			padding: 2.1rem 0 0 7%;
		}
		.feature h2 {
			font-size: clamp(4.35rem, 16vw, 6rem);
		}
		.feature p {
			max-width: 20ch;
			font-size: 0.96rem;
			margin-top: 1.1rem;
		}
		.read-essay {
			margin-top: 0.85rem;
		}
		.eclipse {
			width: min(127%, 35rem);
			left: 70.2%;
			top: 67%;
		}
		.feature canvas {
			height: 26%;
			mask-image: none;
		}
	}

	.topic-bar {
		margin-bottom: 2.5rem;
	}
	.topic-bar nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.6rem;
		border-block: 1px solid var(--line);
		padding-block: 0.5rem;
	}
	.topic-bar a {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-height: 2.5rem;
		color: var(--muted);
		font-size: 0.85rem;
		text-decoration: none;
		border-bottom: 2px solid transparent;
	}
	.topic-bar a[aria-current] {
		color: var(--accent);
		border-color: var(--accent);
	}
	.topic-bar a:hover {
		color: var(--ink);
	}
	.topic-bar a span {
		color: var(--gold);
		font: 0.65rem/1.6 var(--mono);
	}
	.topic-bar p {
		padding-top: 0.8rem;
		color: var(--muted);
		font: 0.68rem/1.6 var(--mono);
	}

	.folio-label,
	.entry-kind {
		color: var(--gold);
		font: 0.68rem/1.6 var(--mono);
		letter-spacing: 0.07em;
		text-transform: uppercase;
	}
	.notes-heading {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
		align-items: center;
		gap: 3rem;
		padding-bottom: 3.5rem;
	}
	.notes-heading > *,
	.creative-content > *,
	.research-list > * {
		min-width: 0;
	}
	.notes-title {
		text-wrap: balance;
		margin-top: 1rem;
		font: 400 clamp(3rem, 5.8vw, 5rem)/1.06 var(--serif);
		letter-spacing: -0.05em;
	}
	.notes-title em {
		color: var(--accent);
		font-weight: 400;
	}
	.introduction > p {
		color: var(--muted);
		font-size: 0.92rem;
		line-height: 1.85;
	}
	.introduction .author-signature {
		margin-bottom: 0.75rem;
		color: var(--violet);
		font: 400 1.4rem/1.3 var(--serif);
	}
	.introduction {
		border-inline-start: 1px solid var(--violet);
		padding-inline-start: 1.35rem;
	}
	.notes-chapter {
		padding-top: 2rem;
		border-top: 1px solid var(--gold);
		scroll-margin-top: 6rem;
	}
	.chapter-heading {
		margin-bottom: 2rem;
	}
	.chapter-heading h2 {
		margin: 0.65rem 0 0.75rem;
		font: 400 clamp(2rem, 3.6vw, 3rem)/1.15 var(--serif);
		letter-spacing: -0.035em;
	}
	.chapter-heading > p:last-child {
		color: var(--muted);
		font-size: 0.9rem;
		line-height: 1.8;
	}
	.reading-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.reading-list li {
		padding: 1.7rem 0;
		border-top: 1px solid var(--line);
	}
	.reading-list h3 {
		margin: 0.55rem 0 0.8rem;
		font: 400 clamp(1.5rem, 2.5vw, 2rem)/1.2 var(--serif);
		letter-spacing: -0.025em;
	}
	.reading-list h3 a {
		display: block;
		min-height: 2.75rem;
		color: var(--ink);
		text-decoration: none;
	}
	.reading-list h3 span {
		color: var(--accent);
		font: 0.9rem/1 var(--mono);
	}
	.reading-list article > p:not(.entry-kind) {
		max-width: 76ch;
		color: var(--muted);
		font-size: 0.9rem;
		line-height: 1.85;
	}
	a:hover {
		color: var(--accent);
	}
	.related-measurements {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.4rem 1.2rem;
		margin-top: 1rem;
		font-size: 0.78rem;
	}
	.related-measurements > span {
		color: var(--muted);
		font: 0.65rem/1.6 var(--mono);
	}
	.chapter-afterword {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.7rem 1.5rem;
		padding-top: 1.2rem;
		border-top: 1px solid var(--line);
		font-size: 0.78rem;
		line-height: 1.75;
	}
	.chapter-afterword > span {
		color: var(--muted);
	}
	.notes-chapter + .notes-chapter,
	.youtube-note + .notes-chapter {
		margin-top: clamp(3rem, 6vw, 5rem);
	}
	.world-artifact {
		margin: 0;
	}
	.creative-content {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: start;
	}
	.creative-content .reading-list li:first-child {
		padding-top: 0;
		border-top: 0;
	}
	.world-artifact img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		object-position: center;
		border: 1px solid var(--line);
	}
	.world-artifact figcaption {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.2rem;
		margin-top: 0.85rem;
		color: var(--muted);
		font-size: 0.76rem;
		line-height: 1.7;
	}
	.research-list,
	.research-paths {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 2.5rem;
	}
	.research-paths {
		margin-top: 1.2rem;
		border-top: 1px solid var(--line);
		padding-top: 1.25rem;
		gap: 1rem 2.5rem;
	}
	.research-paths a {
		display: block;
		text-decoration: none;
	}
	.research-paths strong {
		font-size: 0.92rem;
		font-weight: 500;
	}
	.research-paths a > span {
		display: block;
		margin-top: 0.35rem;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.75;
	}
	.research-paths a:hover strong {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.research-continuation {
		margin-top: 1.1rem;
		font-size: 0.85rem;
		color: var(--muted);
	}
	.youtube-note {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: 3rem;
		margin-top: clamp(3rem, 6vw, 5rem);
		padding: 2rem 0 0 1.5rem;
		border-top: 1px solid var(--violet);
		border-left: 2px solid var(--violet);
		scroll-margin-top: 6rem;
	}
	.youtube-note h2 {
		font: 400 clamp(2rem, 3.5vw, 3rem)/1.15 var(--serif);
	}
	.youtube-note p {
		color: var(--muted);
		font-size: 0.88rem;
		line-height: 1.85;
	}
	.channel-link {
		display: inline-flex;
		align-items: center;
		gap: 1.5rem;
		min-height: 2.75rem;
		margin-top: 0.65rem;
		font-size: 0.9rem;
	}
	@media (max-width: 52rem) {
		.notes-heading {
			grid-template-columns: 1fr;
			gap: 1.7rem;
		}
		.introduction > p {
			max-width: 62ch;
		}
		.youtube-note {
			grid-template-columns: 1fr;
			gap: 1.3rem;
		}
		.creative-content {
			grid-template-columns: 1fr;
			gap: 1.8rem;
		}
		.world-artifact img {
			aspect-ratio: 16 / 9;
		}
	}
	@media (max-width: 35rem) {
		.notes-title {
			font-size: clamp(2.4rem, 11vw, 3.6rem);
		}
		.notes-heading {
			padding-bottom: 2.5rem;
		}
		.reading-list li {
			padding: 1.4rem 0;
		}
		.entry-kind {
			font-size: 0.6rem;
		}
		.youtube-note {
			padding-left: 1rem;
		}
		.research-list,
		.research-paths {
			grid-template-columns: 1fr;
		}
		.topic-bar nav {
			gap: 0.15rem 1.1rem;
		}
	}
</style>

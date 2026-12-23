<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { dev } from '$app/environment';
	import { pushState, replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { prefersReducedMotion } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import { onMount, tick } from 'svelte';
	import Showroom from '$lib/Showroom.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import {
		catalogue,
		introHref,
		isPlainClick,
		showroomHref,
		type IntroTab,
		type ShowroomView
	} from '$lib/showroom';

	const compactScreen = new MediaQuery('(max-width: 63.99rem)');
	const portraitScene = new MediaQuery('(max-width: 50rem) and (orientation: portrait)', false);
	const videoSource = $derived(
		asset(portraitScene.current ? '/mechanimous-mobile-hero.mp4' : '/mechanimous-hero.mp4')
	);
	const videoPoster = $derived(
		asset(portraitScene.current ? '/mechanimous-mobile-frame.webp' : '/mechanimous-poster.webp')
	);
	let readyVideo = $state<string | null>(null);
	let mounted = $state(false);
	let documentVisible = $state(true);
	onMount(() => {
		mounted = true;
	});
	let opener = $state.raw<HTMLElement | null>(null);
	const view = $derived.by((): ShowroomView | null => {
		if (page.state.showroom) return page.state.showroom.view;
		const requested = page.url.searchParams.get('view');
		return requested === 'services' || requested === 'fold' ? requested : null;
	});
	const intro = $derived<IntroTab>(
		page.state.intro?.tab ??
			(page.url.searchParams.get('intro') === 'services'
				? 'services'
				: page.url.searchParams.get('intro') === 'mechamancy'
					? 'mechamancy'
					: view === 'services'
						? 'services'
						: 'mechamancy')
	);
	const introExpanded = $derived(
		page.state.intro?.expanded ?? (page.url.searchParams.has('intro') || !compactScreen.current)
	);
	const defaultIntro = $derived(!page.state.intro && !page.url.searchParams.has('intro'));
	const requestedCase = $derived(
		view === 'services'
			? page.state.showroom
				? page.state.showroom.caseSlug
				: page.url.searchParams.get('case')
			: null
	);
	const selectedCase = $derived(catalogue.cases.find((item) => item.slug === requestedCase));
	const title = $derived(
		selectedCase
			? `${selectedCase.product}: ${selectedCase.title} | Mechanimous`
			: view === 'services'
				? 'Concept Catalogue | Mechanimous'
				: view === 'fold'
					? 'The Fold | Mechanimous'
					: intro === 'services'
						? 'Project Concepts | Mechanimous'
						: 'Mechanimous | Animated Systems'
	);

	const description = $derived(
		selectedCase
			? `Concept for ${selectedCase.audience.toLowerCase()}: ${selectedCase.outcome}`
			: view === 'services'
				? 'Explore ten AI workflow concepts, with invented examples, human responsibility and clear limits.'
				: view === 'fold'
					? 'The Fold is an open community for learning, making useful things and finding collaborators. Explore participation and two paths into project work.'
					: intro === 'services'
						? 'Explore the Mechanimous concept catalogue or find a partner for a project.'
						: 'The creative work of Zenith Runeblade. Films, philosophy and notes on designing agentic systems.'
	);
	const canonicalUrl = $derived(
		selectedCase?.canonicalUrl ??
			new URL(
				view ? showroomHref(view) : intro === 'services' ? introHref('services') : '/',
				'https://mechanimous.ai'
			).href
	);
	const previewImage = 'https://mechanimous.ai/mechanimous-poster.webp';

	async function selectIntro(event: MouseEvent, tab: IntroTab) {
		if (!isPlainClick(event)) return;
		event.preventDefault();
		if (view) {
			opener = event.currentTarget as HTMLElement;
			replaceState('', {
				...page.state,
				intro: { tab, expanded: true },
				showroomIntroChanged: true
			});
		} else if (intro !== tab || !introExpanded || defaultIntro) {
			pushState(resolve(introHref(tab)), {
				...page.state,
				intro: { tab, expanded: true },
				showroom: { view: null },
				showroomDepth: 0,
				showroomPrevious: undefined
			});
		}
		await tick();
		document.querySelector<HTMLElement>('#panel-title')?.focus({ preventScroll: true });
	}

	async function collapseIntro() {
		const trigger = document.querySelector<HTMLElement>(
			compactScreen.current ? '#mage-intro' : '#intro-toggle'
		);
		if (view) opener = trigger;
		replaceState('', {
			...page.state,
			intro: { tab: intro, expanded: false },
			showroomIntroChanged: view ? true : page.state.showroomIntroChanged
		});
		await tick();
		trigger?.focus({ preventScroll: true });
	}

	function handleKey(event: KeyboardEvent) {
		if (event.key !== 'Escape' || event.defaultPrevented) return;
		if (view && compactScreen.current) return;
		const inIntro = document.activeElement?.closest('#info-window');
		if (view && !inIntro) {
			event.preventDefault();
			closeShowroom();
		} else if (introExpanded) {
			event.preventDefault();
			collapseIntro();
		}
	}

	function navigate(event: MouseEvent, target: ShowroomView, slug?: string) {
		if (!isPlainClick(event)) return;
		event.preventDefault();
		const href = showroomHref(target, slug);
		const trigger = event.currentTarget as HTMLElement;
		if (!trigger.closest('#showroom')) opener = trigger;
		if (window.location.pathname + window.location.search === resolve(href)) {
			document.querySelector<HTMLElement>('#showroom-heading')?.focus({ preventScroll: true });
			return;
		}
		pushState(resolve(href), {
			...page.state,
			intro: { tab: intro, expanded: introExpanded },
			showroom: { view: target, caseSlug: slug },
			showroomHasHero:
				(page.state.showroomDepth ?? 0) > 0 ? page.state.showroomHasHero : view === null,
			showroomIntroChanged: view ? page.state.showroomIntroChanged : false,
			showroomDepth: (page.state.showroomDepth ?? 0) + 1,
			showroomPrevious: window.location.pathname + window.location.search
		});
	}

	function closeShowroom(event?: MouseEvent) {
		if (event && !isPlainClick(event)) return;
		event?.preventDefault();
		const depth = page.state.showroomDepth ?? 0;
		if (depth > 0 && page.state.showroomHasHero && !page.state.showroomIntroChanged)
			window.history.go(-depth);
		else
			replaceState(resolve(introHref(intro)), {
				...page.state,
				intro: { tab: intro, expanded: page.state.intro?.expanded ?? true },
				showroom: { view: null },
				showroomDepth: 0,
				showroomIntroChanged: false,
				showroomPrevious: undefined
			});
	}

	function backToCases(event: MouseEvent) {
		if (!isPlainClick(event)) return;
		event.preventDefault();
		if (page.state.showroomPrevious === resolve(showroomHref('services'))) window.history.back();
		else
			replaceState(resolve(showroomHref('services')), {
				...page.state,
				showroom: { view: 'services' }
			});
	}

	function controlVideo(video: HTMLVideoElement) {
		video.muted = true;
		video.defaultMuted = true;
		video.playsInline = true;
		if (/Firefox\//.test(navigator.userAgent)) video.loop = false;
		$effect(() => {
			if (!documentVisible || prefersReducedMotion.current) video.pause();
			else void video.play().catch(() => undefined);
		});
		return () => video.pause();
	}

	function restartVideo(event: Event) {
		if (!documentVisible || prefersReducedMotion.current) return;
		const video = event.currentTarget as HTMLVideoElement;
		video.currentTime = 0;
		void video.play().catch(() => (readyVideo = null));
	}
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Mechanimous" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={previewImage} />
	<meta
		property="og:image:alt"
		content="Mechanimous mage holding an open book beside a glowing portal. AI-generated artwork."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={previewImage} />
	<meta name="theme-color" content="#02060c" />
	{#if dev}<meta name="robots" content="noindex, nofollow" />{/if}
</svelte:head>

<svelte:document onvisibilitychange={() => (documentVisible = !document.hidden)} />
<svelte:window onkeydown={handleKey} />

<main class="hero" inert={view !== null && compactScreen.current}>
	<SiteNav scene />
	<div class="scene-frame">
		{#if mounted && !prefersReducedMotion.current}
			{#key videoSource}
				<video
					{@attach controlVideo}
					class="mage-visual"
					muted
					loop
					playsinline
					preload="none"
					src={videoSource}
					poster={videoPoster}
					aria-hidden="true"
					onloadstart={() => (readyVideo = null)}
					onplaying={(event) => (readyVideo = event.currentTarget.getAttribute('src'))}
					onerror={() => (readyVideo = null)}
					onended={restartVideo}
				></video>
			{/key}
		{/if}

		<picture
			class={{ 'video-ready': readyVideo === videoSource && !prefersReducedMotion.current }}
			aria-hidden="true"
		>
			<source
				media="(max-width: 50rem) and (orientation: portrait)"
				srcset={asset('/mechanimous-mobile-frame.webp')}
			/>
			<img
				class="mage-visual"
				src={asset('/mechanimous-poster.webp')}
				alt=""
				fetchpriority="high"
			/>
		</picture>

		<a
			class="hotspot portal-hotspot"
			href={resolve('/playing-god')}
			aria-label="Enter the portal to Playing God"
			tabindex="-1"
		>
			<span>Playing God</span>
		</a>

		<a
			id="mage-intro"
			class="hotspot mage-hotspot"
			href={resolve(introHref('mechamancy'))}
			aria-label="Show Mechamancy"
			aria-expanded={intro === 'mechamancy' && introExpanded}
			aria-controls="info-window"
			onclick={(event) => selectIntro(event, 'mechamancy')}
		>
			<span>Mechamancy</span>
		</a>

		<a
			class="hotspot book-hotspot"
			href="https://hexanomicon.dev"
			aria-label="Open the Hexanomicon documentation"
		>
			<span>Hexanomicon</span>
		</a>
	</div>

	<header class="brand-lockup">
		<h1>Mechanimous</h1>
		<p>Animated Systems</p>
	</header>

	<img
		class="brand-rune"
		src={asset('/mechanimous-rune.png')}
		alt="Mechanimous rune"
		aria-hidden="true"
	/>

	<div class="scene-links">
		<a class="portal-entry" href={resolve('/playing-god')}>
			<span>Playing God</span>
			<svg
				viewBox="0 0 16 16"
				aria-hidden="true"
				fill="none"
				stroke="currentColor"
				stroke-width="1.4"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M3.5 12.5 12.5 3.5m-8 0h8v8" />
			</svg>
		</a>
		<a
			class="source-credit"
			href="https://github.com/mechanimous"
			target="_blank"
			rel="noreferrer"
			aria-label="Open Mechanimous on GitHub. AI-generated visuals."
		>
			<svg fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
				<path
					d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.67 7.67 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
				/>
			</svg>
			<span>GITHUB</span>
			<span class="source-divider" aria-hidden="true">&amp;</span>
			<span>AI-generated visuals</span>
		</a>
	</div>

	<aside
		id="info-window"
		class={[
			'info-window',
			intro === 'services' && 'services-active',
			!introExpanded && 'collapsed',
			defaultIntro && 'default-intro'
		]}
		aria-labelledby="intro-heading"
	>
		<h2 id="intro-heading">{intro === 'mechamancy' ? 'Mechamancy' : 'Services'}</h2>
		<button
			id="intro-toggle"
			class="panel-toggle"
			type="button"
			data-intro={intro}
			aria-label={introExpanded ? 'Collapse introduction' : 'Expand introduction'}
			aria-expanded={introExpanded}
			aria-controls={introExpanded ? 'info-content' : undefined}
			onclick={(event) => (introExpanded ? collapseIntro() : selectIntro(event, intro))}
		>
			<span aria-hidden="true">{introExpanded ? '−' : '+'}</span>
		</button>
		{#if introExpanded}
			<div id="info-content" class="info-content">
				{#if intro === 'mechamancy'}
					<h3 id="panel-title" tabindex="-1"><span>The Path</span><span>To Mastery</span></h3>
					<p class="panel-copy mechamancy-copy">
						Unearth the ancient mysteries of the <a href="https://hexanomicon.dev">Hexanomicon</a>
						and summon the <a href="https://hexanomicon.dev/divination/lich/">Lich</a>.
					</p>
					<p class="panel-copy mechamancy-copy">
						Rise as a Magus of the Fold and let <a href="https://hexanomicon.dev/divination/"
							>Divination</a
						>
						guide you toward
						<a href="https://hexanomicon.dev/divination/transcendence/">Transcendence</a>.
					</p>
					<a
						class="panel-action"
						data-open="fold"
						href={resolve(showroomHref('fold'))}
						onclick={(event) => navigate(event, 'fold')}
					>
						<span>Enter the Fold<small>The Fold · open community</small></span><span
							aria-hidden="true">→</span
						>
					</a>
				{:else}
					<h3 id="panel-title" tabindex="-1"><span>Project</span><span>Concepts</span></h3>
					<p class="panel-copy">
						Explore ideas for what agentic systems could do, with example workflows and room for
						human judgment.
					</p>
					<a
						class="panel-action"
						data-open="services"
						href={resolve(showroomHref('services'))}
						aria-haspopup="dialog"
						onclick={(event) => navigate(event, 'services')}
					>
						<span>Explore use cases<small>{catalogue.cases.length} concepts to explore</small></span
						>
						<span aria-hidden="true">→</span>
					</a>
					<a class="conversation-link" href={resolve('/partners')}>
						Find a delivery partner <span aria-hidden="true">↗</span>
					</a>
				{/if}
			</div>
		{/if}
	</aside>
</main>

{#if view}
	<Showroom
		{view}
		modal={compactScreen.current}
		returnFocus={opener}
		closeHref={introHref(intro)}
		fallbackFocus={intro}
		{selectedCase}
		unknownCase={Boolean(requestedCase && !selectedCase)}
		{navigate}
		close={closeShowroom}
		back={backToCases}
	/>
{/if}

<style>
	.hero {
		position: relative;
		width: 100%;
		height: 100svh;
		min-width: 0;
		overflow: hidden;
		background: #02060c;
		color: #f5fbff;
		color-scheme: dark;
		isolation: isolate;
	}

	.scene-frame {
		--scene-cover-width: calc(100svh * 1.7931034483);
		position: absolute;
		top: 50%;
		left: 50%;
		z-index: 1;
		width: max(100vw, var(--scene-cover-width));
		aspect-ratio: 1664 / 928;
		overflow: hidden;
		background: #02060c;
		transform: translate(-50%, -50%);
	}

	.mage-visual,
	picture {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
	}

	.mage-visual {
		object-fit: cover;
		object-position: center;
	}

	video {
		z-index: 1;
	}

	picture {
		z-index: 2;
		opacity: 1;
		pointer-events: none;
		transition: opacity 700ms ease;
	}

	picture.video-ready {
		opacity: 0;
	}

	.brand-lockup {
		position: fixed;
		top: clamp(0.85rem, 1.8vw, 1.8rem);
		left: clamp(0.85rem, 2vw, 2.2rem);
		z-index: 60;
		pointer-events: none;
		text-shadow: 0 0.15rem 1.4rem rgba(0, 0, 0, 0.76);
	}

	.brand-lockup h1 {
		margin: 0;
		font-size: clamp(2.8rem, 4.6vw, 5.5rem);
		font-weight: 520;
		letter-spacing: -0.065em;
		line-height: 0.88;
	}

	.brand-lockup p {
		margin: 0.9rem 0 0 0.16em;
		color: rgba(190, 239, 255, 0.88);
		font-size: clamp(0.7rem, 0.92vw, 0.96rem);
		font-weight: 650;
		letter-spacing: 0.34em;
		text-transform: uppercase;
	}

	.brand-rune {
		position: fixed;
		bottom: max(1rem, env(safe-area-inset-bottom));
		left: clamp(0.85rem, 2vw, 2.2rem);
		z-index: 62;
		width: clamp(2.35rem, 4vw, 3.35rem);
		height: auto;
		filter: drop-shadow(0 0 0.55rem rgba(102, 213, 255, 0.24));
		pointer-events: none;
		user-select: none;
	}

	.scene-links {
		position: fixed;
		bottom: max(1rem, env(safe-area-inset-bottom));
		right: clamp(0.85rem, 2vw, 2.2rem);
		z-index: 62;
		display: grid;
		grid-auto-rows: 1fr;
		gap: 0.45rem;
	}

	.scene-links a {
		justify-content: center;
		display: inline-flex;
		align-items: center;
		gap: 0.42rem;
		max-width: calc(100vw - 1.7rem);
		border: 1px solid rgba(167, 224, 242, 0.14);
		border-radius: 999px;
		background: rgba(2, 8, 14, 0.26);
		box-shadow: 0 0.45rem 1.5rem rgba(0, 0, 0, 0.22);
		backdrop-filter: blur(0.35rem) saturate(1.08);
		color: rgba(201, 233, 242, 0.68);
		font-size: 0.62rem;
		font-weight: 650;
		letter-spacing: 0.12em;
		line-height: 1;
		padding: 0.58rem 0.75rem 0.58rem 0.62rem;
		text-decoration: none;
		text-transform: uppercase;
		transition:
			border-color 220ms ease,
			background 220ms ease,
			color 220ms ease,
			box-shadow 220ms ease;
	}

	.scene-links a:hover,
	.hero:has(.portal-hotspot:hover) .portal-entry {
		border-color: rgba(129, 236, 251, 0.52);
		background: rgba(4, 16, 25, 0.48);
		box-shadow: 0 0 1.2rem rgba(68, 220, 246, 0.16);
		color: #e8fbff;
	}

	.scene-links a:focus-visible {
		outline: 2px solid #72eafd;
		outline-offset: 0.25rem;
	}

	.scene-links svg {
		width: 0.92rem;
		height: 0.92rem;
		flex: 0 0 auto;
	}

	.source-divider {
		color: rgba(129, 236, 251, 0.5);
	}

	.info-window {
		--panel-accent: 125, 229, 246;
		position: fixed;
		top: clamp(7.5rem, 9.4vw, 8.9rem);
		left: clamp(0.85rem, 2vw, 2.2rem);
		z-index: 70;
		width: 16rem;
		padding: 0.85rem 1.1rem 1.15rem;
		border: 1px solid rgba(var(--panel-accent), 0.27);
		border-radius: 0.65rem;
		background: #071521eb;
		box-shadow:
			0 1rem 2.6rem #0004,
			inset 0 0 1.7rem rgba(var(--panel-accent), 0.025);
		backdrop-filter: blur(0.75rem) saturate(1.2);
		-webkit-backdrop-filter: blur(0.75rem) saturate(1.2);
	}
	.info-window.services-active {
		--panel-accent: 202, 165, 255;
	}
	.info-window.collapsed {
		padding-block: 0.6rem;
	}
	#intro-heading {
		display: grid;
		place-items: center;
		margin: 0;
		min-height: 2.75rem;
		padding-inline: 1.6rem;
		color: rgb(var(--panel-accent));
		font-size: 0.875rem;
		font-weight: 600;
		letter-spacing: 0.13em;
		text-align: center;
		text-transform: uppercase;
	}
	.info-content {
		padding-top: 0.7rem;
		max-height: calc(100dvh - 16rem);
		overflow-y: auto;
		overscroll-behavior: contain;
		scrollbar-width: thin;
	}
	.info-content h3 {
		margin: 0;
		font-size: 1.7rem;
		font-weight: 500;
		letter-spacing: -0.045em;
		line-height: 1.08;
	}
	.info-content h3 span {
		display: block;
	}
	.panel-copy {
		margin: 1rem 0 0;
		color: #c1ccd9;
		font-size: 0.9rem;
		line-height: 1.55;
	}
	.panel-copy + .panel-copy {
		margin-top: 0.75rem;
	}
	.panel-copy a {
		color: #98eaf7;
		text-underline-offset: 0.2em;
	}
	.panel-action {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin-top: 1.25rem;
		padding: 0.85rem 0.7rem;
		border: 1px solid rgba(var(--panel-accent), 0.3);
		border-radius: 0.35rem;
		background: rgba(var(--panel-accent), 0.07);
		color: rgb(var(--panel-accent));
		text-decoration: none;
		font-size: 0.9rem;
		line-height: 1.4;
	}
	.panel-action:hover {
		background: rgba(var(--panel-accent), 0.14);
	}
	.panel-action small {
		display: block;
		margin-top: 0.25rem;
		font-size: 0.7rem;
		color: #a9bacb;
	}
	.conversation-link {
		display: inline-block;
		padding-block: 0.9rem 0.3rem;
		color: #d7c4f8;
		font-size: 0.8rem;
		text-underline-offset: 0.2em;
	}
	.panel-toggle {
		position: absolute;
		top: 0.85rem;
		right: 0.25rem;
		display: grid;
		width: 2.5rem;
		height: 2.75rem;
		place-items: center;
		border: 0;
		background: transparent;
		color: #b6c9d7;
		cursor: pointer;
		font-size: 1.25rem;
	}
	.collapsed .panel-toggle {
		inset: 0;
		width: 100%;
		height: 100%;
		justify-items: end;
		padding-right: 1rem;
	}
	.panel-toggle:hover {
		color: white;
	}
	.panel-action:focus-visible,
	.conversation-link:focus-visible,
	.panel-toggle:focus-visible,
	.panel-copy a:focus-visible {
		outline: 2px solid rgb(var(--panel-accent));
		outline-offset: 3px;
		border-radius: 0.2rem;
	}
	.hotspot {
		position: absolute;
		z-index: 10;
		display: block;
		border: 0;
		border-radius: 1rem;
		background: transparent;
		color: transparent;
		cursor: pointer;
		text-decoration: none;
	}

	.hotspot span {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.hotspot:focus-visible {
		outline: 2px solid #72eafd;
		outline-offset: 0.25rem;
		box-shadow: 0 0 1.8rem rgba(68, 220, 246, 0.44);
	}

	.mage-hotspot {
		top: 4%;
		left: 20%;
		width: 31%;
		height: 94%;
	}

	.book-hotspot {
		top: 22%;
		left: 44%;
		z-index: 12;
		width: 18%;
		height: 31%;
	}

	.portal-hotspot {
		top: 1%;
		left: 65%;
		z-index: 11;
		width: 34%;
		height: 98%;
	}

	@media (max-width: 63.99rem) {
		.brand-lockup {
			top: 4.8rem;
		}
	}

	@media (max-width: 50rem) and (orientation: portrait) {
		.scene-frame {
			--scene-cover-width: calc(100svh * 0.5625);
			aspect-ratio: 720 / 1280;
		}

		.brand-lockup {
			top: 4.8rem;
			left: 0.7rem;
		}

		.brand-lockup h1 {
			font-size: clamp(2.3rem, 10vw, 4.25rem);
		}

		.brand-lockup p {
			margin-top: 0.68rem;
			font-size: 0.64rem;
		}

		.scene-links {
			bottom: max(0.8rem, env(safe-area-inset-bottom));
			right: 0.7rem;
		}
		.scene-links a {
			font-size: 0.57rem;
			letter-spacing: 0.1em;
			padding: 0.6rem 0.7rem 0.6rem 0.58rem;
		}

		.brand-rune {
			bottom: max(0.85rem, env(safe-area-inset-bottom));
			left: 0.7rem;
			width: 2.7rem;
		}

		.mage-hotspot {
			top: 24%;
			left: 7%;
			width: 61%;
			height: 74%;
		}

		.book-hotspot {
			top: 32%;
			left: 53%;
			width: 36%;
			height: 25%;
		}

		.portal-hotspot {
			top: 0;
			left: 61%;
			width: 39%;
			height: 99%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		video {
			display: none;
		}

		picture,
		.panel-toggle {
			transition: none;
		}
	}

	@media (max-width: 63.99rem) {
		.info-window {
			top: auto;
			bottom: calc(5.7rem + max(1rem, env(safe-area-inset-bottom)));
			left: 0.7rem;
			right: 0.7rem;
			width: auto;
			padding: 0.65rem 1.1rem 0.85rem;
			background: #071521eb;
		}
		.panel-toggle {
			top: 0.65rem;
			right: 0.6rem;
		}
		.info-content {
			max-height: min(59dvh, 30rem, calc(100dvh - 15rem - env(safe-area-inset-bottom)));
			padding-top: 0.9rem;
		}
		.info-window.default-intro,
		.info-window.collapsed {
			display: none;
		}
	}

	@media (max-width: 63.99rem) and (max-height: 41rem) {
		.hero:has(.info-window:not(.default-intro, .collapsed)) .brand-lockup {
			opacity: 0;
		}
	}

	@supports ((backdrop-filter: blur(1rem)) or (-webkit-backdrop-filter: blur(1rem))) {
		@media (min-width: 64rem) {
			.info-window {
				background: linear-gradient(135deg, #142c3c68, #07111d75);
			}
		}
	}
</style>

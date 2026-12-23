<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	let { scene = false }: { scene?: boolean } = $props();
	const section = $derived(page.route.id?.split('/')[1]);
	const blogSection = $derived(
		section === 'blog' || section === 'workflows' || section === 'build' || section === 'benchmarks'
	);
	const links = [
		{ href: '/blog', label: 'Blog' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/partners', label: 'Partners' },
		{ href: '/services', label: 'Contact' }
	] as const;
</script>

<header class={['site-header', scene && 'scene-nav']}>
	{#if !scene}
		<div class="masthead">
			<a class="wordmark" href={resolve('/')} aria-label="Mechanimous home">
				<span class="wordmark-rune" aria-hidden="true"
					><img src={asset('/mechanimous-rune.png')} alt="" width="256" height="256" /></span
				>
				<span>Mechanimous<small>Animated Systems</small></span>
			</a>
		</div>
	{/if}
	<nav aria-label="Main navigation">
		<div class="nav-links">
			{#each links as item (item.href)}
				<a
					href={resolve(item.href)}
					aria-current={page.route.id === item.href
						? 'page'
						: item.href === '/blog' && blogSection
							? 'location'
							: undefined}
				>
					<span class="nav-label">{item.label}</span>
				</a>
			{/each}
		</div>
		<div class="nav-socials">
			<a
				href="https://github.com/hexanomicon/lychd"
				aria-label="LychD on GitHub"
				title="LychD on GitHub"
			>
				<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
					<path
						d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.562.104.768-.244.768-.542 0-.267-.01-.974-.015-1.912-3.13.68-3.791-1.508-3.791-1.508-.512-1.3-1.25-1.646-1.25-1.646-1.022-.7.078-.685.078-.685 1.13.08 1.725 1.16 1.725 1.16 1.004 1.72 2.634 1.223 3.276.935.102-.727.393-1.223.715-1.504-2.499-.284-5.127-1.25-5.127-5.566 0-1.23.44-2.233 1.16-3.02-.116-.285-.503-1.43.11-2.98 0 0 .945-.303 3.094 1.154a10.78 10.78 0 0 1 5.626 0c2.148-1.457 3.092-1.154 3.092-1.154.614 1.55.227 2.695.111 2.98.722.787 1.158 1.79 1.158 3.02 0 4.327-2.632 5.279-5.14 5.557.404.35.764 1.044.764 2.104 0 1.52-.014 2.747-.014 3.12 0 .3.203.65.774.54A11.25 11.25 0 0 0 12 .75Z"
					/>
				</svg>
			</a>
			<a
				href="https://www.youtube.com/@mechanimous"
				aria-label="Mechanimous on YouTube"
				title="Mechanimous on YouTube"
			>
				<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
					<path
						d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1 31.4 31.4 0 0 0 .5-5.8 31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"
					/>
				</svg>
			</a>
		</div>
	</nav>
</header>

<style>
	.site-header {
		position: relative;
	}
	.masthead {
		display: flex;
		align-items: center;
		width: min(100% - 6rem, var(--content-width, 76rem));
		margin-inline: auto;
		height: 6.5rem;
		border-bottom: 1px solid var(--line);
	}
	.wordmark {
		display: flex;
		align-items: center;
		gap: 1rem;
		color: var(--ink);
		text-decoration: none;
		font: 400 1.9rem/1.15 var(--sans);
		letter-spacing: -0.055em;
	}
	.wordmark small {
		display: block;
		margin-top: 0.5rem;
		color: var(--muted);
		font: 0.61rem/1.5 var(--mono);
		text-transform: uppercase;
		letter-spacing: 0.14em;
	}
	.wordmark-rune {
		position: relative;
		width: 3.1rem;
		height: 3.65rem;
		flex: none;
		overflow: hidden;
		mix-blend-mode: screen;
	}
	.wordmark-rune img {
		position: absolute;
		display: block;
		width: 5.45rem;
		height: 5.45rem;
		max-width: none;
		left: -1.3rem;
		top: -1.1rem;
	}
	nav {
		position: fixed;
		top: 1.55rem;
		right: clamp(1rem, 2vw, 2.2rem);
		z-index: 85;
		display: flex;
		align-items: stretch;
		justify-content: space-between;
		gap: 1.7rem;
		padding: 0.3rem 1rem;
		border: 1px solid #bbdfeb26;
		border-radius: 0.2rem;
		background: #09131ded;
		backdrop-filter: blur(13px) saturate(1.2);
		font-family: system-ui, sans-serif;
	}
	.scene-nav nav {
		background: #09162175;
	}
	.nav-links {
		display: flex;
		gap: 1.7rem;
	}
	nav a {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 2.75rem;
		min-width: 2.75rem;
		padding: 0.3rem;
		color: #d9e3e8;
		text-decoration: none;
	}
	.nav-label {
		font:
			400 0.85rem/1.4 system-ui,
			sans-serif;
		white-space: nowrap;
	}
	.nav-links a::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 2px;
		background: #91e6df;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 180ms ease;
	}
	.nav-links a[aria-current]::after {
		transform: scaleX(1);
	}
	nav a[aria-current],
	nav a:hover {
		color: #98eaf7;
	}
	nav a:focus-visible {
		outline: 2px solid #98eaf7;
		outline-offset: 2px;
		border-radius: 2px;
	}
	.nav-socials {
		display: flex;
		align-items: center;
		gap: 0.2rem;
		padding-left: 0.8rem;
		position: relative;
	}
	.nav-socials::before {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		height: 1rem;
		border-left: 1px solid #bbdfeb26;
		transform: translateY(-50%);
	}
	.nav-socials a {
		width: 2.75rem;
		padding: 0;
	}
	.nav-socials svg {
		width: 1.1rem;
		height: 1.1rem;
	}
	@media (max-width: 63.99rem) {
		nav {
			top: 0.7rem;
			left: 0.7rem;
			right: 0.7rem;
			gap: 0.7rem;
			padding: 0.1rem 0.7rem;
		}
		.nav-links {
			flex: 1;
			justify-content: space-between;
			gap: 0.7rem;
		}
		.masthead {
			padding-top: 4rem;
			height: 10.5rem;
		}
	}
	@media (max-width: 52rem) {
		.masthead {
			width: calc(100% - 3rem);
		}
	}
	@media (max-width: 36rem) {
		.wordmark {
			font-size: 1.7rem;
			gap: 0.7rem;
		}
		.wordmark small {
			font-size: 0.53rem;
			letter-spacing: 0.08em;
		}
		nav {
			gap: 0.5rem;
		}
		.nav-links {
			gap: 0.35rem;
		}
		.nav-socials {
			gap: 0;
			padding-left: 0.25rem;
		}
		.nav-socials a {
			width: 2.75rem;
		}
	}
	@media (max-width: 30rem) {
		.masthead {
			width: calc(100% - 2rem);
		}
		.nav-label {
			font-size: 0.8rem;
		}
	}
	@media (max-width: 26rem) {
		nav {
			padding-inline: 0.3rem;
			gap: 0.25rem;
		}
		.nav-links {
			gap: 0.2rem;
		}
		.nav-links a {
			padding-inline: 0.15rem;
			min-width: 0;
		}
		.nav-socials a {
			width: clamp(2.15rem, 11vw, 2.75rem);
			min-width: 0;
		}
		.nav-label {
			font-size: clamp(0.735rem, 3.5vw, 0.8rem);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.nav-links a::after {
			transition: none;
		}
	}
</style>

<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import '$lib/editorial.css';
	let { children } = $props();
	const fullBleed = $derived(
		page.route.id === '/' || page.route.id === '/garage' || page.route.id === '/playing-god'
	);
</script>

{#if fullBleed}
	{@render children()}
{:else}
	<div class="editorial">
		<a class="skip-link" href="#content">Skip to content</a>
		<SiteNav />
		<main id="content">{@render children()}</main>
		<footer class="editorial-footer">
			<div class="footer-signature">
				<a class="footer-brand" href={resolve('/')}>Mechanimous</a>
				<p>Zenith Runeblade</p>
			</div>
			<nav class="footer-links" aria-label="Footer">
				<a href={resolve('/services')}>Contact</a>
				<a href="https://hexanomicon.dev">Hexanomicon</a>
				<a href="https://github.com/mechanimous">Mechanimous on GitHub</a>
				<a href="#content">Back to the beginning ↑</a>
			</nav>
		</footer>
	</div>
{/if}

<style>
	.editorial-footer {
		width: min(100% - 6rem, var(--content-width));
		margin: 0 auto;
		border-top: 1px solid var(--gold);
		padding: 2rem 0 2.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}
	.footer-brand {
		font: 400 1.8rem/1.3 var(--serif);
		color: var(--ink);
		text-decoration: none;
	}
	.footer-signature p {
		margin-top: 0.5rem;
		color: var(--muted);
		font: 0.64rem/1.7 var(--mono);
	}
	.footer-links {
		display: flex;
		align-items: flex-start;
		gap: 1.7rem;
		flex-wrap: wrap;
	}
	.footer-links a {
		font: 0.7rem/1.7 var(--mono);
		color: var(--muted);
		text-decoration: none;
	}
	.footer-links a:hover {
		color: var(--ink);
	}
	@media (max-width: 52rem) {
		.editorial-footer {
			width: calc(100% - 3rem);
		}
	}
	@media (max-width: 30rem) {
		.editorial-footer {
			width: calc(100% - 2rem);
		}
		.footer-links {
			gap: 1.2rem;
		}
	}
</style>

<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Partners — Snayu and LychD core development"
	description="Meet Snayu, Mechanimous’s software engineering partner. The India-based team develops LychD’s core and delivers custom software worldwide."
	path="/partners"
/>

<header class="partners-heading">
	<h1 class="page-title">Partners</h1>
	<p class="lede">The team helping bring the work to life.</p>
</header>

<article class="partner" aria-labelledby="snayu-title">
	<div class="identity">
		<img src={asset('/partners/snayu.png')} alt="" width="80" height="80" />
		<div>
			<h2 id="snayu-title">Snayu</h2>
			<p class="location">Based in India · Working worldwide</p>
		</div>
	</div>
	<div class="details">
		<p class="role">LychD core development &amp; custom software</p>
		<p>
			Snayu is an independent software engineering team and a partner of Mechanimous. They develop
			the core of <a href={resolve('/projects#lychd')}>LychD</a> and build custom software for clients
			worldwide, including in Europe.
		</p>
		<p>
			For work that needs people on the ground, Snayu is starting with in-person consultations, site
			visits and on-site rollout in India and nearby Asian markets.
		</p>
		<a class="text-link" href="https://snayu.ai/">
			Visit Snayu <span aria-hidden="true">↗</span>
		</a>
	</div>
</article>

<style>
	.partners-heading {
		margin-bottom: clamp(2rem, 4vw, 4rem);
	}
	.partner {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.6fr);
		align-items: start;
		gap: 2rem 4rem;
		padding-block: clamp(1.75rem, 4vw, 3rem);
		border-block: 1px solid var(--line);
	}
	.identity {
		display: flex;
		align-items: center;
		gap: 1rem;
		min-width: 0;
	}
	.identity img {
		flex: none;
		width: 4.5rem;
		height: 4.5rem;
		object-fit: contain;
		padding: 0.6rem;
		border: 1px solid var(--line);
		border-radius: 0.5rem;
		background: var(--soft);
	}
	h2 {
		font: 400 clamp(2rem, 3.5vw, 3rem)/1.15 var(--serif);
	}
	.location {
		margin-top: 0.45rem;
		color: var(--muted);
		font: 0.72rem/1.7 var(--mono);
	}
	.details {
		max-width: 65ch;
	}
	.details p {
		color: var(--muted);
		text-wrap: pretty;
	}
	.details .role {
		color: var(--ink);
		font-weight: 600;
	}
	.details p + p {
		margin-top: 0.85rem;
	}
	.details .text-link {
		margin-top: 1.25rem;
	}
	@media (max-width: 48rem) {
		.partner {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
	}
</style>

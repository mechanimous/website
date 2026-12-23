<script lang="ts">
	import { resolve } from '$app/paths';
	import { dev } from '$app/environment';
	import Seo from '$lib/components/Seo.svelte';
	import { catalogue, contactTarget } from '$lib/showroom';
</script>

<Seo
	title="Contact Zenith Runeblade"
	description="Talk to Zenith Runeblade about agentic systems architecture or creative work. Find a Mechanimous partner for software delivery and on-site rollout."
	path="/services"
/>

<header class="contact-intro">
	<h1 class="page-title">Contact</h1>
	<p class="lede">An architecture question, a film idea, or a project that needs a team?</p>
</header>

<div class="contact-paths">
	<section id="conversation" aria-labelledby="personal-title">
		<h2 id="personal-title">Talk to Zenith</h2>
		<p>
			Email me to discuss the architecture of an agentic system or a creative collaboration. Tell me
			what you’re making and the part you’d like to think through together.
		</p>
		<a class="text-link" href={`mailto:${contactTarget('Mechanimous — a conversation')}`}>
			{catalogue.contactEmail} <span aria-hidden="true">↗</span>
		</a>
	</section>
	<section aria-labelledby="delivery-title">
		<h2 id="delivery-title">Find a delivery partner</h2>
		<p>
			For business workflows, technical validation, software delivery or work at your site, find a
			partner who can take the next step with you.
		</p>
		<a class="text-link" href={resolve('/partners')}>
			Meet the partners <span aria-hidden="true">→</span>
		</a>
	</section>
</div>

{#if dev}
	<p class="concepts">
		<a href={resolve('/?view=services')}>Explore the concept catalogue</a>
	</p>
{/if}

<style>
	.contact-intro {
		margin-bottom: clamp(2rem, 5vw, 4rem);
	}
	.contact-paths {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.75rem 4rem;
		max-width: 60rem;
	}
	.contact-paths section {
		border-top: 1px solid var(--line);
		padding-top: 1.2rem;
	}
	h2 {
		font: 400 clamp(1.6rem, 3vw, 2.4rem)/1.2 var(--serif);
	}
	.contact-paths p {
		margin: 0.75rem 0 1.15rem;
		color: var(--muted);
		text-wrap: pretty;
	}
	.concepts {
		margin-top: 3rem;
		font: 0.8rem/1.55 var(--mono);
	}
	@media (max-width: 42rem) {
		.contact-paths {
			grid-template-columns: 1fr;
		}
	}
</style>

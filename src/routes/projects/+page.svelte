<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Projects"
	description="Read Playing God, an illustrated essay about AI, and explore the interactive Mechanimous Garage."
	path="/projects"
	image="/garage-demo/media/supra-scene.webp"
	imageAlt="A Toyota Supra in the Mechanimous Garage showroom."
/>

<h1 class="page-title">Projects</h1>

<article class="project">
	<a href={resolve('/playing-god')} aria-label="Read Playing God">
		<img
			src={asset('/doom/asi.webp')}
			alt="A lone figure stands under a vast black sphere."
			width="1672"
			height="941"
		/>
	</a>
	<div class="project-copy">
		<p class="project-status">Illustrated essay</p>
		<h2>Playing <em>God</em></h2>
		<p class="description">
			We asked a machine to finish a sentence. What happens when it can build its own successor?
		</p>
		<a class="text-link" href={resolve('/playing-god')}>Read Playing God</a>
	</div>
</article>

<article class="project">
	<img
		src={asset('/garage-demo/media/supra-scene.webp')}
		alt="Toyota Supra in the Garage showroom."
		width="1440"
		height="960"
	/>
	<div class="project-copy">
		<p class="project-status">Interactive prototype</p>
		<h2>Mechanimous Garage</h2>
		<p class="description">
			Browse the cars in an interactive showroom. Dealers can upload a vehicle photo, review its
			showroom scene and choose the image buyers see in the listing.
		</p>
		<a class="text-link" href={resolve('/garage')}>Open Garage</a>
	</div>
</article>

<style>
	.project {
		display: grid;
		grid-template-columns: minmax(0, 1.6fr) minmax(16rem, 1fr);
		align-items: center;
		gap: clamp(1.6rem, 4vw, 4rem);
		margin-top: clamp(1.5rem, 3vw, 3rem);
		padding-block: clamp(1.25rem, 2.5vw, 2rem);
		border-block: 1px solid var(--line);
	}
	.project img {
		display: block;
		width: 100%;
		height: auto;
	}
	.project + .project {
		margin-top: 0;
		border-top: 0;
	}
	.project-status {
		color: var(--gold);
		font: 0.875rem/1.5 var(--mono);
	}
	h2 {
		padding-top: 0.6rem;
		font: 400 clamp(2rem, 3.6vw, 3.6rem)/1.03 var(--serif);
		letter-spacing: -0.04em;
	}
	.description {
		padding-block: 1.1rem;
		max-width: 40ch;
		color: var(--muted);
	}
	@media (max-width: 52rem) {
		.project {
			grid-template-columns: 1fr;
		}
	}
</style>

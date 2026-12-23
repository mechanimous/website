<script lang="ts">
	import { base } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Garage — Interactive car showroom demo"
	description="Browse the used-car showroom or try the dealer workflow. Upload vehicle photos, review showroom scenes and manage listings in this browser."
	path="/garage"
	image="/garage-demo/media/supra-scene.webp"
	imageAlt="A Toyota Supra in the Mechanimous Garage showroom."
/>

<h1 class="visually-hidden">Mechanimous Garage</h1>
<iframe class="garage-viewport" src="{base}/garage-demo/index.html" title="Mechanimous Garage"
></iframe>

<style>
	:global(html:has(.garage-viewport)) {
		overflow: hidden;
		scrollbar-gutter: auto;
	}

	iframe {
		display: block;
		width: 100%;
		height: 100dvh;
		border: 0;
		background: #101316;
	}
</style>

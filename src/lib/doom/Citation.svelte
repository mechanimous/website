<script lang="ts">
	import type { Snippet } from 'svelte';
	import { sources } from './story';

	let { source, children }: { source: keyof typeof sources; children: Snippet } = $props();
	const entry = $derived(sources[source]);
</script>

<a
	class="citation"
	href={entry.url}
	title={entry.name + ' — ' + entry.title}
	target="_blank"
	rel="external noreferrer">{@render children()}</a
>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import './workflows.css';

	let { children }: { children: Snippet } = $props();
</script>

{@render children()}

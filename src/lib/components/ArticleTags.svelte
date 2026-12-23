<script lang="ts">
	import { resolve } from '$app/paths';
	import { blogTags, type BlogTag } from '$lib/editorial/blog-tags';

	let { tags }: { tags: readonly BlogTag[] } = $props();
</script>

<ul class="article-tags" aria-label="Article topics">
	{#each tags as tag (tag)}
		<li>
			<a href={resolve(`/blog?tag=${tag}`)}>
				<span aria-hidden="true">#</span>{blogTags.find((topic) => topic.slug === tag)?.label}
			</a>
		</li>
	{/each}
</ul>

<style>
	.article-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 1rem;
		margin: 0.75rem 0 0.25rem;
		padding: 0;
		list-style: none;
	}
	li {
		margin: 0;
		padding: 0;
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
		min-height: 1.875rem;
		padding: 0.2rem 0;
		color: var(--gold);
		font: 0.7rem/1.5 var(--mono);
		text-decoration: none;
		border-bottom: 1px solid var(--line);
	}
	span {
		color: var(--muted);
	}
	a:hover {
		color: var(--accent);
		border-color: var(--accent);
	}
</style>

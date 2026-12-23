<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
	let {
		title,
		description,
		path,
		label,
		contents,
		companion,
		children
	}: {
		title: string;
		description: string;
		path: string;
		label: string;
		contents: readonly { id: string; title: string }[];
		companion: { path: '/blog/the-bridge-that-was-never-needed' | '/blog/trimurti'; title: string };
		children: Snippet;
	} = $props();
</script>

<Seo {title} {description} {path} type="article" tags={['Research', 'Philosophy']} />

{#snippet chapterLinks()}
	<ol>
		{#each contents as section (section.id)}
			<li><a href={'#' + section.id}>{section.title}</a></li>
		{/each}
	</ol>
{/snippet}

<article class="philosophy-article">
	<nav class="essay-breadcrumbs" aria-label="Breadcrumb">
		<a href={resolve('/blog')}>Blog</a><span aria-hidden="true">/</span>
		<a href={resolve('/blog?tag=philosophy')}>Philosophy</a>
	</nav>
	<header class="essay-heading">
		<p class="eyebrow">An essay / {label}</p>
		<h1>{title}</h1>
		<p class="essay-author">By Zenith Runeblade</p>
		<ArticleTags tags={['research', 'philosophy']} />
	</header>
	<div class="essay-layout">
		<aside class="essay-margin">
			<nav class="desktop-contents" aria-label="In this essay">
				<p>In this essay</p>
				{@render chapterLinks()}
			</nav>
			<details class="mobile-contents">
				<summary>In this essay <span>{contents.length} sections</span></summary>
				<nav aria-label="In this essay">{@render chapterLinks()}</nav>
			</details>
		</aside>
		<div class="essay-body">
			{@render children()}
			<footer class="essay-afterword">
				<p>Continue reading</p>
				<a class="companion" href={resolve(companion.path)}
					>{companion.title} <span aria-hidden="true">↗</span></a
				>
				<a class="back-to-philosophy" href={resolve('/blog?tag=philosophy')}
					>All philosophy essays</a
				>
			</footer>
		</div>
	</div>
</article>

<style>
	.essay-breadcrumbs {
		display: flex;
		gap: 0.7rem;
		font: 0.72rem/1.6 var(--mono);
		color: var(--muted);
	}
	.essay-breadcrumbs a {
		text-decoration: none;
	}
	.essay-heading {
		padding-block: clamp(2rem, 5vw, 4rem) 2.5rem;
		border-bottom: 1px solid var(--gold);
	}
	.essay-heading .eyebrow {
		color: var(--gold);
	}
	h1 {
		max-width: 22ch;
		margin: 0.9rem 0 1.6rem;
		font: 400 clamp(2.6rem, 5.7vw, 5rem)/1.07 var(--serif);
		letter-spacing: -0.04em;
	}
	.essay-author {
		color: var(--muted);
		font-size: 0.83rem;
	}
	.essay-layout {
		display: grid;
		grid-template-columns: minmax(11rem, 0.7fr) minmax(0, 2fr);
		gap: clamp(2.5rem, 6vw, 6rem);
		padding-top: 3rem;
	}
	.essay-margin nav {
		position: sticky;
		top: 7rem;
	}
	.essay-margin p {
		margin-bottom: 1rem;
		font: 0.66rem/1.6 var(--mono);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--gold);
	}
	.essay-margin ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.essay-margin a {
		display: block;
		padding-block: 0.45rem;
		font: 0.79rem/1.6 var(--sans);
		color: var(--muted);
		text-decoration: none;
	}
	.essay-margin a:hover {
		color: var(--accent);
	}
	.mobile-contents {
		display: none;
	}
	.mobile-contents summary {
		padding-block: 0.75rem;
		color: var(--gold);
		font: 0.8rem/1.6 var(--mono);
	}
	.mobile-contents summary span {
		margin-left: 0.6rem;
		color: var(--muted);
		font-size: 0.7rem;
	}
	.essay-body {
		max-width: 69ch;
		min-width: 0;
	}
	.essay-body :global(p),
	.essay-body :global(li) {
		font-size: 1.04rem;
		line-height: 1.9;
		overflow-wrap: anywhere;
	}
	.essay-body :global(p) {
		margin-block: 0 1.2rem;
	}
	.essay-body :global(h2) {
		margin-block: 3.5rem 1.5rem;
		font: 400 clamp(1.9rem, 3vw, 2.7rem)/1.18 var(--serif);
		letter-spacing: -0.025em;
		color: var(--ink);
	}
	.essay-body :global(h2:first-child) {
		margin-top: 0;
	}
	.essay-body :global(h3) {
		margin-block: 2.5rem 1.2rem;
		font: 400 1.5rem/1.35 var(--serif);
		color: var(--gold);
	}
	.essay-body :global(ul),
	.essay-body :global(ol) {
		padding-left: 1.5rem;
		margin-block: 1rem 1.75rem;
	}
	.essay-body :global(li) {
		padding-left: 0.3rem;
		margin-bottom: 0.8rem;
	}
	.essay-body :global(li::marker) {
		color: var(--gold);
	}
	.essay-body :global(strong) {
		font-weight: 600;
	}
	.essay-body :global(code) {
		font: 0.9em/1.7 var(--mono);
		color: var(--accent);
		white-space: normal;
		overflow-wrap: anywhere;
	}
	.essay-body :global(blockquote) {
		margin: 2rem 0;
		padding: 0.5rem 0 0.5rem 1.5rem;
		border-left: 2px solid var(--violet);
		color: var(--accent);
	}
	.essay-body :global(blockquote p) {
		font: 400 1.4rem/1.6 var(--serif);
		margin: 0;
	}
	.essay-body :global(hr) {
		border: 0;
		border-top: 1px solid var(--line);
		margin-block: 3rem;
	}
	.essay-afterword {
		margin-top: 4rem;
		padding-top: 2rem;
		border-top: 1px solid var(--gold);
	}
	.essay-afterword > p {
		font: 0.68rem/1.6 var(--mono);
		color: var(--gold);
		text-transform: uppercase;
	}
	.companion {
		display: block;
		font: 400 1.6rem/1.35 var(--serif);
		text-decoration: none;
	}
	.companion span {
		font: 0.9rem/1 var(--mono);
	}
	.back-to-philosophy {
		display: inline-block;
		margin-top: 1.5rem;
		font-size: 0.8rem;
	}
	@media (max-width: 52rem) {
		.desktop-contents {
			display: none;
		}
		.mobile-contents {
			display: block;
			border-bottom: 1px solid var(--line);
		}
		.essay-layout {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
		.essay-margin nav {
			position: static;
		}
		.essay-margin ol {
			columns: 2;
			column-gap: 2rem;
		}
		.essay-margin li {
			break-inside: avoid;
		}
	}
	@media (max-width: 35rem) {
		.essay-margin ol {
			columns: 1;
		}
		.essay-body :global(p),
		.essay-body :global(li) {
			font-size: 1rem;
		}
		.essay-body :global(li ul),
		.essay-body :global(li ol) {
			padding-left: 1rem;
		}
	}
</style>

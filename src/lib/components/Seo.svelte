<script lang="ts">
	import { dev } from '$app/environment';
	let {
		title,
		description,
		path,
		image = '/mechanimous-poster.webp',
		imageAlt,
		type = 'website',
		tags = []
	}: {
		title: string;
		description: string;
		path: string;
		image?: string;
		imageAlt?: string;
		type?: 'website' | 'article';
		tags?: readonly string[];
	} = $props();
	const url = $derived(new URL(path, 'https://mechanimous.ai').href);
	const imageUrl = $derived(new URL(image, 'https://mechanimous.ai').href);
	const fullTitle = $derived(`${title} | Mechanimous`);
	const imageDescriptions: Record<string, string> = {
		'/mechanimous-poster.webp':
			'A hooded mechanical mage beside a cyan-violet portal. AI-generated Mechanimous artwork.',
		'/editorial/workstation.jpg': 'Zenith Runeblade’s workstation with two NVIDIA RTX 3090 GPUs.',
		'/editorial/workflows/q_mage.jpg': 'An AI-generated mage from the Mechanimous image workflow.',
		'/editorial/workflows/q_fashion.jpg':
			'An AI-generated fashion portrait from the Mechanimous image workflow.'
	};
	const socialImageAlt = $derived(imageAlt ?? imageDescriptions[image] ?? title);
	const structuredData = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': type === 'article' ? 'Article' : 'WebPage',
			name: title,
			headline: title,
			description,
			url,
			image: imageUrl,
			inLanguage: 'en',
			...(tags.length ? { keywords: tags.join(', ') } : {}),
			...(type === 'article'
				? {
						author: {
							'@type': 'Person',
							name: 'Zenith Runeblade',
							url: 'https://mechanimous.ai/blog#about'
						}
					}
				: {})
		}).replace(/</g, '\\u003c')
	);
	// JSON escapes '<', so content cannot terminate the inert JSON-LD script.
	const structuredDataElement = $derived(
		'<script type="application/ld+json">' + structuredData + '</scr' + 'ipt>'
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:site_name" content="Mechanimous" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	{#if type === 'article'}
		{#each tags as tag (tag)}<meta property="article:tag" content={tag} />{/each}
	{/if}
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:alt" content={socialImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	<meta name="twitter:image:alt" content={socialImageAlt} />
	<meta name="theme-color" content="#090e13" />
	{#if dev}<meta name="robots" content="noindex, nofollow" />{/if}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON serialized above with script-breaking characters escaped. -->
	{@html structuredDataElement}
</svelte:head>

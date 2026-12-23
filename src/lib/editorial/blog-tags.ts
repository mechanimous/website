export const blogTags = [
	{ slug: 'research', label: 'Research' },
	{ slug: 'workflows', label: 'Workflows' },
	{ slug: 'philosophy', label: 'Philosophy' },
	{ slug: 'hardware', label: 'Hardware' },
	{ slug: 'tweaks', label: 'Tweaks' }
] as const;

export type BlogTag = (typeof blogTags)[number]['slug'];

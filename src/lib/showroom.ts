import { dev } from '$app/environment';
import draftCatalogue from './content/catalogue.json';

export type ShowroomView = 'services' | 'fold';
export type IntroTab = 'mechamancy' | 'services';
export type UseCase = (typeof draftCatalogue.cases)[number];

// The draft is reviewable in Vite dev. Production does not include its cases.
export const catalogue: Pick<typeof draftCatalogue, 'cases' | 'categories' | 'contactEmail'> = dev
	? draftCatalogue
	: { cases: [], categories: [], contactEmail: 'contact@mechanimous.ai' };

export function introHref(tab: IntroTab) {
	return `/?intro=${tab}` as const;
}

export function showroomHref(view: ShowroomView, slug?: string) {
	const params = new URLSearchParams({ view });
	if (view === 'services' && slug) params.set('case', slug);
	return `/?${params}` as const;
}

export function isPlainClick(event: MouseEvent) {
	return (
		event.button === 0 &&
		!event.defaultPrevented &&
		!event.metaKey &&
		!event.ctrlKey &&
		!event.shiftKey &&
		!event.altKey
	);
}

export function contactTarget(subject: string) {
	return `${catalogue.contactEmail}?subject=${encodeURIComponent(subject)}`;
}

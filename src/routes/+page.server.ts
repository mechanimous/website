import { dev } from '$app/environment';
import { resolve } from '$app/paths';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	if (
		!dev &&
		(url.searchParams.get('view') === 'services' || url.searchParams.get('intro') === 'services')
	) {
		redirect(302, resolve('/services'));
	}
};

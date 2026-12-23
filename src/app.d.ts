// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			intro?: { tab: 'mechamancy' | 'services'; expanded: boolean };
			showroom?: { view: 'services' | 'fold' | null; caseSlug?: string };
			showroomDepth?: number;
			showroomHasHero?: boolean;
			showroomIntroChanged?: boolean;
			showroomPrevious?: string;
		}
		// interface Platform {}
	}
}

export {};

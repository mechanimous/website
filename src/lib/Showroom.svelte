<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		catalogue,
		contactTarget,
		isPlainClick,
		type IntroTab,
		showroomHref,
		type ShowroomView,
		type UseCase
	} from './showroom';
	import { untrack } from 'svelte';

	interface Props {
		modal: boolean;
		returnFocus: HTMLElement | null;
		closeHref: `/?intro=${IntroTab}`;
		fallbackFocus: IntroTab;
		view: ShowroomView;
		selectedCase: UseCase | undefined;
		unknownCase: boolean;
		navigate: (event: MouseEvent, view: ShowroomView, slug?: string) => void;
		close: (event?: MouseEvent) => void;
		back: (event: MouseEvent) => void;
	}

	let {
		modal,
		view,
		selectedCase,
		unknownCase,
		navigate,
		close,
		back,
		returnFocus,
		closeHref,
		fallbackFocus
	}: Props = $props();
	let category = $state('All');
	let listReturn: { slug: string; scrollTop: number } | null = null;
	let lastContent: 'case' | 'list' | 'fold' | null = null;
	const categories = ['All', ...catalogue.categories];
	const visibleCases = $derived(
		category === 'All'
			? catalogue.cases
			: catalogue.cases.filter((item) => item.category === category)
	);
	const heading = $derived(
		selectedCase?.title ?? (view === 'services' ? 'Choose a possibility.' : 'Enter the Fold')
	);

	function mountDialog(dialog: HTMLDialogElement) {
		const initialTrigger = untrack(() => returnFocus) ?? document.activeElement;
		const previousOverflow = document.body.style.overflow;
		dialog.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
		$effect(() => {
			const active = document.activeElement;
			const focusedInside = dialog.contains(active);
			// Switching modality requires closing the existing dialog first.
			dialog.close();
			if (modal) dialog.showModal();
			else dialog.show();
			document.body.style.overflow = modal ? 'hidden' : previousOverflow;
			if (focusedInside && active instanceof HTMLElement) active.focus({ preventScroll: true });
			else if (modal) dialog.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
		});
		return () => {
			const restoreFocus = dialog.contains(document.activeElement);
			dialog.close();
			document.body.style.overflow = previousOverflow;
			queueMicrotask(() => {
				if (!restoreFocus && document.activeElement !== document.body) return;
				const trigger = untrack(() => returnFocus) ?? initialTrigger;
				if (
					trigger instanceof HTMLElement &&
					trigger !== document.body &&
					trigger.isConnected &&
					trigger.getClientRects().length
				)
					trigger.focus({ preventScroll: true });
				else {
					const tab = document.querySelector<HTMLElement>(
						`[data-intro="${untrack(() => fallbackFocus)}"]`
					);
					const fallback = tab?.getClientRects().length
						? tab
						: document.querySelector<HTMLElement>('#mage-intro');
					fallback?.focus({ preventScroll: true });
				}
			});
		};
	}

	function focusContent(node: HTMLElement) {
		untrack(() => {
			const content = view === 'fold' ? 'fold' : selectedCase ? 'case' : 'list';
			const restore = content === 'list' && lastContent === 'case' && listReturn;
			node
				.closest('.panel-scroll')
				?.scrollTo({ top: restore ? restore.scrollTop : 0, behavior: 'instant' });
			const target = restore
				? node.querySelector<HTMLElement>(`[data-case="${restore.slug}"]`)
				: node.querySelector<HTMLElement>('h2');
			target?.focus({ preventScroll: true });
			lastContent = content;
		});
	}

	function openCase(event: MouseEvent, item: UseCase) {
		if (!isPlainClick(event)) return;
		const card = event.currentTarget as HTMLElement;
		listReturn = { slug: item.slug, scrollTop: card.closest('.panel-scroll')?.scrollTop ?? 0 };
		navigate(event, 'services', item.slug);
	}

	function cancel(event: Event) {
		event.preventDefault();
		close();
	}

	function containFocus(event: KeyboardEvent) {
		if (!modal || event.key !== 'Tab') return;
		const dialog = event.currentTarget as HTMLDialogElement;
		const controls = Array.from(
			dialog.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), summary, [tabindex="0"]'
			)
		).filter((node) => node.getClientRects().length > 0);
		const first = controls[0];
		const last = controls.at(-1);
		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last?.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first?.focus();
		}
	}
</script>

<dialog
	id="showroom"
	open
	class="showroom"
	aria-labelledby="showroom-heading"
	aria-modal={modal}
	oncancel={cancel}
	onkeydown={containFocus}
	{@attach mountDialog}
>
	<header class="panel-bar">
		<p class="panel-context">
			<span aria-hidden="true">✧</span>{view === 'services' ? 'Use cases' : 'The Fold'}
		</p>
		<div class="panel-controls">
			<a
				class="close"
				href={resolve(closeHref)}
				onclick={close}
				aria-label={view === 'services' ? 'Close use cases' : 'Close The Fold'}
				><span aria-hidden="true">×</span></a
			>
		</div>
	</header>
	<div class="panel-scroll">
		{#key `${view}:${selectedCase?.slug ?? 'index'}`}
			<div class="panel-content" class:case-detail={!!selectedCase} {@attach focusContent}>
				{#if selectedCase && view === 'services'}
					<a class="back-link" href={resolve(showroomHref('services'))} onclick={back}
						><span aria-hidden="true">←</span> All use cases</a
					>
					<div class="eyebrow">
						<span>{selectedCase.product}</span><span class="status">Concept</span>
					</div>
					<h2 id="showroom-heading" tabindex="-1">{heading}</h2>
					<p class="lead">{selectedCase.problem}</p>
					<p>{selectedCase.outcome}</p>
					<section aria-labelledby="workflow-title">
						<h3 id="workflow-title">How it would work</h3>
						<ol class="workflow">
							{#each selectedCase.workflow as step, index (step)}
								<li>
									<span class="step-number" aria-hidden="true">0{index + 1}</span><span>{step}</span
									>
								</li>
							{/each}
						</ol>
					</section>
					<section class="example" aria-labelledby="example-title">
						<h3 id="example-title">Example</h3>
						<p class="small muted">Invented input and draft, not a software result.</p>
						<div>
							<h4>Input</h4>
							<p>{selectedCase.example.input}</p>
						</div>
						<div>
							<h4>Draft</h4>
							<p>{selectedCase.example.output}</p>
						</div>
					</section>
					<section aria-labelledby="status-title">
						<h3 id="status-title">People & limits</h3>
						<p>{selectedCase.authority}</p>
						<ul class="limits">
							{#each selectedCase.limitations as limit (limit)}<li>{limit}</li>{/each}
						</ul>
						<p class="small muted">Concept only; not implemented or validated.</p>
					</section>
				{:else if view === 'services'}
					<h2 id="showroom-heading" tabindex="-1">{heading}</h2>
					<p class="lead">
						Explore ideas for agentic engineering and custom integrations. Start with a problem from
						your work.
					</p>
					<p class="status-note">
						<span class="status">Concepts</span> Proposed workflows to explore. Client outcomes have not
						yet been validated.
					</p>
					{#if unknownCase}<p class="notice" role="status">
							That use case is not in this collection. Choose one below.
						</p>{/if}
					<fieldset class="filters">
						<legend>Explore a field</legend>
						<div>
							{#each categories as option (option)}<button
									type="button"
									aria-pressed={category === option}
									onclick={() => (category = option)}>{option}</button
								>{/each}
						</div>
					</fieldset>
					<p class="result-count" role="status">
						{visibleCases.length}
						{visibleCases.length === 1 ? 'possibility' : 'possibilities'}
					</p>
					<div class="case-grid">
						{#each visibleCases as item, index (item.slug)}
							<a
								class="case-card"
								data-case={item.slug}
								href={resolve(showroomHref('services', item.slug))}
								onclick={(event) => openCase(event, item)}
							>
								<div class="card-top">
									<span>{item.product}</span><span class="card-index" aria-hidden="true"
										>{String(index + 1).padStart(2, '0')}</span
									>
								</div>
								<h3>{item.title}</h3>
								<p>{item.audience}</p>
								<div class="card-bottom">
									<span class="status">Concept</span><span
										>Explore <span aria-hidden="true">↗</span></span
									>
								</div>
							</a>
						{/each}
					</div>
				{:else}
					<p class="eyebrow">
						<span class="tiny-rune" aria-hidden="true">✧</span> The Fold · open community
					</p>
					<h2 id="showroom-heading" tabindex="-1">{heading}</h2>
					<p class="lead">
						Some people see what a business needs. Some love making things work. Here, they can
						learn from each other.
					</p>
					<div class="fold-cycle">
						<span>Discover a need</span><span>Make a small thing</span><span
							>Teach someone else</span
						>
					</div>
					<section>
						<h3>Come with curiosity.</h3>
						<p>
							Read, ask questions, try an idea or find a collaborator. You can begin with an
							ordinary problem and a paper sketch. No membership fee or client project is required.
						</p>
						<a class="text-link" href={resolve('/blog')}
							>Read the Blog <span aria-hidden="true">→</span></a
						>
					</section>
					<section aria-labelledby="work-paths">
						<p class="eyebrow">When an opportunity becomes work</p>
						<h3 id="work-paths">Two ways to work together.</h3>
						<div class="partnership-paths">
							<article>
								<span class="path-number">01 / Build with us</span>
								<h4>A shared project.</h4>
								<p>
									Bring a real opportunity, help deliver it, or teach the people who will use it.
									For a founder-led engagement, agree your fee or share for that contribution before
									work starts.
								</p>
							</article>
							<article>
								<span class="path-number">02 / Build your own</span>
								<h4>Your client. Your practice.</h4>
								<p>
									Lead your own engagement and choose your collaborators. If you need help with
									LychD, discuss optional paid core support with the founder.
								</p>
							</article>
						</div>
						<p class="small muted">
							Client responsibility, scope, payment basis and support are agreed for each project.
							There is no automatic percentage or payment for recruiting members. Technical
							readiness and support scope must be confirmed.
						</p>
						<a class="text-link" href={resolve('/partners')}
							>Find a delivery partner <span aria-hidden="true">→</span></a
						>
					</section>
					<section>
						<h3>Open projects and private commissions.</h3>
						<p>
							For projects led by Mechanimous, agreed development can be free when the reusable
							implementation becomes open source. Confidential custom work is paid. A client fee
							waiver does not change contributors’ agreed pay. Independent teams set their own
							client terms.
						</p>
						<p class="small muted">
							The agreement names what is delivered and published. Hosting, other services, training
							and support are priced separately unless included. Client data stays private; names
							and case stories need separate publication permission.
						</p>
					</section>
					<details class="lore">
						<summary>And the mage, the book, the story?</summary>
						<p>
							The imagery belongs to the philosophical world of the Hexanomicon: learning, agency
							and the long work of building. Explore it, question it, or simply enjoy creating
							something. You do not need to share a worldview to take part.
						</p>
						<a href="https://hexanomicon.dev/divination/lich/">Enter the Hexanomicon ↗</a>
					</details>
				{/if}
				{#if view === 'fold'}
					<footer class="panel-footer">
						<a href={`mailto:${contactTarget('Mechanimous - hello')}`}>{catalogue.contactEmail}</a
						><span>Mechanimous · Animated Systems</span>
					</footer>
				{/if}
			</div>
		{/key}
	</div>
</dialog>

<style>
	.showroom {
		--muted: #a7b7c7;
		--accent: #96eee6;
		--panel-glass: linear-gradient(135deg, #0b1c2ccc, #060d17d1);
		position: fixed;
		z-index: 30;
		inset: 1.25rem 1.25rem 1.25rem auto;
		margin: 0;
		width: min(42.5rem, calc(100vw - 2.5rem));
		height: calc(100dvh - 2.5rem);
		max-height: none;
		max-width: none;
		padding: 0;
		border: 1px solid #30404f;
		border-radius: 1.15rem;
		background: #0a1420;
		color: #eef5fb;
		box-shadow: 0 30px 100px #0008;
		overflow: hidden;
	}
	@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
		.showroom {
			background: var(--panel-glass);
			-webkit-backdrop-filter: blur(0.875rem) saturate(1.08);
			backdrop-filter: blur(0.875rem) saturate(1.08);
		}
	}
	.showroom[open] {
		display: flex;
		flex-direction: column;
	}
	.showroom::backdrop {
		background: linear-gradient(90deg, #02060c26, #02060c80);
	}
	.panel-bar {
		display: flex;
		align-items: center;
		gap: 1.6rem;
		flex-shrink: 0;
		padding: 0.8rem 1.3rem;
		border-bottom: 1px solid #26333f;
		background: #0d192599;
	}
	.panel-context {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin: 0;
		color: #c5d9e7;
		font-size: 0.85rem;
		letter-spacing: 0.08em;
	}
	.panel-context span {
		color: var(--accent);
		font-size: 1.35rem;
	}
	.panel-controls {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-left: auto;
	}
	.close {
		width: 2.75rem;
		height: 2.75rem;
		display: grid;
		place-items: center;
		color: #dce7f1;
		text-decoration: none;
		border-radius: 50%;
		border: 1px solid #344451;
		font-size: 1.65rem;
		line-height: 1;
	}
	.close:hover {
		background: #1d303d;
	}
	.panel-scroll {
		overflow-y: auto;
		overscroll-behavior: contain;
		scrollbar-width: thin;
		scrollbar-color: #435564 #0a1420;
		min-height: 0;
	}
	.panel-content {
		padding: 2.1rem clamp(1.25rem, 3vw, 2.6rem) 1.4rem;
	}
	h2 {
		margin: 0;
		max-width: 15ch;
		font-size: clamp(2.3rem, 3.4vw, 3.35rem);
		letter-spacing: -0.06em;
		line-height: 1.04;
		font-weight: 520;
		white-space: pre-line;
		text-wrap: balance;
		outline: none;
	}
	h3 {
		font-size: 1.3rem;
		letter-spacing: -0.03em;
		line-height: 1.25;
		font-weight: 560;
		margin: 0 0 0.75rem;
	}
	h4 {
		font-size: 0.95rem;
		font-weight: 650;
		margin: 0 0 0.6rem;
	}
	p {
		margin: 0 0 1rem;
		line-height: 1.65;
	}
	.lead {
		margin: 1.2rem 0 1.2rem;
		font-size: 1.06rem;
		color: #c6d3df;
		max-width: 47ch;
	}
	.eyebrow {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin: 0 0 1.2rem;
		color: var(--accent);
		font-size: 0.7rem;
		line-height: 1.5;
		font-weight: 650;
		letter-spacing: 0.13em;
		text-transform: uppercase;
	}
	.tiny-rune {
		font-size: 1.3rem;
	}
	.status {
		display: inline-flex;
		align-items: center;
		width: fit-content;
		padding: 0.3rem 0.55rem;
		border: 1px solid #6c6039;
		border-radius: 0.3rem;
		color: #e8d696;
		background: #242316;
		font-size: 0.65rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		line-height: 1.2;
		text-transform: uppercase;
	}
	.status-note {
		padding: 1rem 0;
		border-block: 1px solid #27343e;
		color: var(--muted);
		font-size: 0.87rem;
		line-height: 1.6;
	}
	.status-note .status {
		margin-right: 0.4rem;
	}
	.filters {
		padding: 0;
		border: 0;
		margin: 1.2rem 0 0.8rem;
		min-width: 0;
	}
	.filters legend {
		padding: 0;
		margin-bottom: 0.8rem;
		font-size: 0.8rem;
		color: #bac9d6;
	}
	.filters div {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.filters button {
		min-height: 2.75rem;
		padding: 0.5rem 0.75rem;
		color: #b9c8d6;
		border: 1px solid #31414f;
		border-radius: 0.35rem;
		background: transparent;
		cursor: pointer;
		font-size: 0.8rem;
	}
	.filters button[aria-pressed='true'] {
		border-color: #7fcbc5;
		background: #183630;
		color: #c5fff5;
	}
	.result-count {
		color: #839aaa;
		font-size: 0.75rem;
		margin: 0.8rem 0;
	}
	.case-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}
	.case-card {
		display: flex;
		flex-direction: column;
		min-width: 0;
		padding: 1.2rem;
		border: 1px solid #2c3f4d;
		border-radius: 0.55rem;
		text-decoration: none;
		background: linear-gradient(145deg, #142631bf, #101e2abf 65%);
		color: #f0f7ff;
		transition:
			border-color 180ms ease,
			background 180ms ease;
	}
	.case-card:hover {
		border-color: #77bdbb;
		background: #172e38e6;
	}
	.card-top {
		display: flex;
		gap: 0.4rem;
		justify-content: space-between;
		color: #a8c3d0;
		font-size: 0.72rem;
		margin-bottom: 1.2rem;
	}
	.card-index {
		color: #668593;
		font-variant-numeric: tabular-nums;
	}
	.case-card h3 {
		font-size: 1.2rem;
		line-height: 1.25;
		letter-spacing: -0.035em;
	}
	.case-card p {
		color: var(--muted);
		font-size: 0.8rem;
		line-height: 1.5;
		margin-bottom: 1.5rem;
	}
	.card-bottom {
		margin-top: auto;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.75rem;
		color: var(--accent);
	}
	section {
		margin: 2rem 0;
	}
	.case-detail section {
		margin: 1.4rem 0;
	}
	.case-detail .workflow li {
		margin: 0.55rem 0;
	}
	.case-detail .example > div {
		padding-top: 0.75rem;
		margin-top: 0.75rem;
	}
	.text-link,
	.back-link,
	.lore a {
		color: var(--accent);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.25em;
		display: inline-block;
		padding-block: 0.7rem;
		line-height: 1.4;
	}
	.back-link {
		font-size: 0.85rem;
		margin: -0.8rem 0 1.8rem;
	}
	.back-link span {
		margin-right: 0.4rem;
	}
	.workflow {
		list-style: none;
		padding: 0;
		margin: 1rem 0;
	}
	.workflow li {
		display: flex;
		gap: 1rem;
		margin: 1rem 0;
		line-height: 1.6;
		color: #c5d3e0;
	}
	.step-number {
		flex-shrink: 0;
		color: #81b6bd;
		font-size: 0.8rem;
		padding-top: 0.2rem;
		font-variant-numeric: tabular-nums;
	}
	.example {
		background: #111f2a;
		border: 1px solid #30424e;
		padding: 1.4rem;
		border-radius: 0.6rem;
	}
	.example > div {
		border-top: 1px solid #30404d;
		padding-top: 1.1rem;
		margin-top: 1.1rem;
	}
	.example h4 {
		color: #96c2c6;
	}
	.example p {
		font-size: 0.95rem;
		margin-bottom: 0;
	}
	.example .small {
		margin-bottom: 1rem;
		font-size: 0.8rem;
	}
	.muted {
		color: var(--muted);
	}
	.small {
		font-size: 0.83rem;
		line-height: 1.65;
	}
	.limits {
		color: var(--muted);
		font-size: 0.9rem;
		padding-left: 1.2rem;
		line-height: 1.6;
	}
	.limits li {
		padding-left: 0.3rem;
		margin: 0.5rem 0;
	}
	.fold-cycle {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		border-block: 1px solid #30424d;
		padding: 1rem 0;
		gap: 0.9rem;
		color: #bce3df;
		font-size: 0.8rem;
		line-height: 1.5;
	}
	.partnership-paths {
		display: grid;
		gap: 0.8rem;
		margin: 1.2rem 0;
	}
	.partnership-paths article {
		border: 1px solid #35434e;
		border-radius: 0.6rem;
		padding: 1.4rem;
		background: #10212b;
	}
	.path-number {
		display: block;
		margin-bottom: 1rem;
		font-size: 0.75rem;
		color: #9dc5c8;
	}
	.partnership-paths h4 {
		font-size: 1.25rem;
		letter-spacing: -0.03em;
	}
	.partnership-paths p {
		font-size: 0.95rem;
		color: #c5d5df;
		margin-bottom: 0;
	}
	.lore {
		margin-top: 2rem;
		border-top: 1px solid #30424d;
		padding-top: 0.8rem;
	}
	.lore summary {
		cursor: pointer;
		padding: 0.8rem 0;
		color: #bfc2df;
		line-height: 1.5;
	}
	.lore p {
		margin-top: 0.8rem;
		color: var(--muted);
		font-size: 0.9rem;
	}
	.notice {
		padding: 1rem;
		border: 1px solid #5d536b;
		border-radius: 0.4rem;
	}
	.panel-footer {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		margin-top: 2rem;
		padding-top: 1.2rem;
		border-top: 1px solid #273945;
		font-size: 0.75rem;
		color: #8299ab;
	}
	.panel-footer a {
		color: #c2d3df;
		width: fit-content;
		padding-block: 0.7rem;
		text-underline-offset: 0.2em;
	}
	a:focus-visible,
	button:focus-visible,
	summary:focus-visible {
		outline: 2px solid #a4eee2;
		outline-offset: 4px;
		border-radius: 0.2rem;
	}
	@media (max-width: 63.99rem) {
		.showroom {
			--panel-glass: linear-gradient(135deg, #0b1c2cdb, #060d17e0);
			inset: 0;
			width: 100%;
			height: 100dvh;
			border: 0;
			border-radius: 0;
		}
		.panel-bar {
			padding-top: max(0.75rem, env(safe-area-inset-top));
		}
		.panel-content {
			max-width: 42.5rem;
			margin-inline: auto;
			padding-bottom: max(1.5rem, env(safe-area-inset-bottom));
		}
	}
	@media (max-width: 30rem) {
		.panel-bar {
			gap: 1rem;
			padding-inline: 1rem;
		}
		.panel-content {
			padding: 1.7rem 1.15rem max(1.5rem, env(safe-area-inset-bottom));
		}
		h2 {
			font-size: 2.4rem;
		}
		.case-grid {
			grid-template-columns: 1fr;
		}
		.case-card {
			padding: 1.2rem;
		}
		.case-card h3 {
			font-size: 1.35rem;
		}
		.case-card p {
			font-size: 0.9rem;
			margin-bottom: 1.2rem;
		}
		.card-top {
			margin-bottom: 0.8rem;
		}
		.example {
			padding: 1.2rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.case-card {
			transition: none;
		}
	}
</style>

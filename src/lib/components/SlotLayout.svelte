<script lang="ts">
	const positions = [1, 2, 3, 4, 5, 6, 7];
</script>

<figure class="slot-layout">
	<div class="slot-heading">
		<div>
			<p class="section-kicker">Physical slot layout</p>
			<p class="board-name">ASRock X870E Taichi</p>
		</div>
		<p class="slot-link-note">
			CPU-direct connections<br /><span>Gen4 ×8 per GPU under load</span>
		</p>
	</div>

	<div class="slot-axis" aria-hidden="true">
		<span>Case positions</span><span>Side-on schematic</span>
	</div>
	<div
		class="slot-view"
		role="img"
		aria-label="Side-on schematic. The upper ASUS ROG Strix RTX 3090 occupies relative case positions one to three. Position four is free. The lower Zotac RTX 3090 Trinity occupies positions five to seven. The motherboard has two GPU connectors, PCIE1 and PCIE2, four positions apart. PCIE2 is near the lower board edge. The cooler bodies are simplified, not drawn to measured dimensions."
	>
		{#each positions as position (position)}
			<span class="case-position" class:free-position={position === 4} style:grid-row={position}>
				{position.toString().padStart(2, '0')}
			</span>
		{/each}

		<div class="motherboard-rail"></div>
		<div class="board-socket upper-socket"><span>PCIE1</span><i></i></div>
		<div class="board-socket lower-socket"><span>PCIE2</span><i></i></div>
		<span class="board-edge">Lower<br />board edge</span>

		<div class="physical-gpu upper-gpu">
			<span class="gpu-position">Upper GPU</span>
			<strong>ASUS ROG Strix</strong>
			<span class="gpu-model">RTX 3090 <span>·</span> 24 GB</span>
			<div class="cooler-fins"></div>
		</div>

		<div class="free-gap">
			<div><strong>One free position</strong><span>Space between the cards</span></div>
			<div class="air-lines"><i></i><i></i><i></i></div>
		</div>

		<div class="physical-gpu lower-gpu">
			<span class="gpu-position">Lower GPU</span>
			<strong>Zotac Trinity</strong>
			<span class="gpu-model">RTX 3090 <span>·</span> 24 GB</span>
			<div class="cooler-fins"></div>
		</div>

		<div class="connector-spacing">
			<div><strong>4</strong><span>positions<br />between<br />connectors</span></div>
		</div>
	</div>

	<div class="slot-reading">
		<span><i class="connector-key"></i>Two motherboard connectors</span>
		<span><i class="gap-key"></i>One free case-slot position</span>
		<span class="mobile-spacing">Four-position connector spacing</span>
	</div>
	<figcaption>
		Schematic of my layout, numbered from the upper GPU. Cooler bodies are simplified to three
		positions; the gap is shown in case-slot positions, not measured millimetres.
	</figcaption>
</figure>

<style>
	.slot-layout {
		--slot-pitch: 3.8rem;
		--rail-width: 6.5rem;
		margin: 2.5rem 0 3rem;
		padding-block: 1.7rem 1.4rem;
		border-block: 1px solid var(--line);
	}
	.slot-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem;
		margin-bottom: 2rem;
	}
	.board-name {
		margin-top: 0.5rem;
		font-family: var(--serif);
		font-size: clamp(1.2rem, 2.2vw, 1.7rem);
		line-height: 1.25;
	}
	.slot-link-note {
		color: var(--ink);
		font: 0.68rem/1.7 var(--mono);
		text-align: right;
	}
	.slot-link-note span {
		color: var(--muted);
	}
	.slot-axis {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		margin-bottom: 0.9rem;
		color: var(--muted);
		font: 0.69rem/1.5 var(--mono);
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}
	.slot-axis span:first-child {
		width: calc(var(--rail-width) + 1rem);
	}
	.slot-view {
		display: grid;
		grid-template-columns: 2rem var(--rail-width) minmax(0, 1fr) 8rem;
		grid-template-rows: repeat(7, var(--slot-pitch));
		position: relative;
	}
	.case-position {
		grid-column: 1;
		align-self: center;
		color: var(--muted);
		font: 0.7rem/1 var(--mono);
		font-variant-numeric: tabular-nums;
	}
	.case-position.free-position {
		color: var(--accent);
	}
	.motherboard-rail {
		grid-column: 2;
		grid-row: 1 / 6;
		align-self: start;
		justify-self: end;
		width: 0.85rem;
		height: calc(var(--slot-pitch) * 4.5 + 0.65rem);
		margin-right: 1.15rem;
		border: 1px solid var(--diagram-line);
		border-radius: 2px;
		background: var(--soft);
	}
	.board-socket {
		grid-column: 2;
		align-self: center;
		display: flex;
		align-items: center;
		justify-content: end;
		gap: 0.6rem;
		z-index: 1;
	}
	.board-socket span {
		padding-block: 0.35rem;
		background: var(--paper);
		color: var(--muted);
		font: 0.69rem/1 var(--mono);
	}
	.board-socket i {
		width: 2.1rem;
		height: 0.5rem;
		border-radius: 1px 0 0 1px;
		background: var(--accent);
	}
	.upper-socket {
		grid-row: 1;
	}
	.lower-socket {
		grid-row: 5;
	}
	.board-edge {
		grid-column: 2;
		grid-row: 6;
		align-self: start;
		justify-self: end;
		margin: 0.25rem 1rem 0 0;
		color: var(--muted);
		font: 0.69rem/1.6 var(--mono);
		text-align: right;
	}
	.physical-gpu {
		position: relative;
		grid-column: 3;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: start;
		gap: 0.65rem;
		min-width: 0;
		margin-block: 0.35rem;
		padding: 1.25rem clamp(1rem, 3vw, 2rem);
		overflow: hidden;
		border: 1px solid color-mix(in srgb, var(--accent) 46%, var(--paper));
		border-radius: 4px;
		background: linear-gradient(105deg, var(--soft), var(--paper));
	}
	.physical-gpu::before {
		content: '';
		position: absolute;
		inset: 0.7rem 0.7rem auto auto;
		width: 0.25rem;
		height: 0.25rem;
		border-radius: 50%;
		background: var(--diagram-line);
	}
	.upper-gpu {
		grid-row: 1 / 4;
	}
	.lower-gpu {
		grid-row: 5 / 8;
	}
	.gpu-position {
		color: var(--accent);
		font: 0.69rem/1.4 var(--mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}
	.physical-gpu strong {
		position: relative;
		z-index: 1;
		max-width: 14ch;
		font: 400 clamp(1.3rem, 2.6vw, 2rem)/1.12 var(--serif);
		letter-spacing: -0.02em;
	}
	.gpu-model {
		position: relative;
		z-index: 1;
		color: var(--muted);
		font: 0.73rem/1.5 var(--mono);
	}
	.gpu-model > span {
		padding-inline: 0.2rem;
	}
	.cooler-fins {
		position: absolute;
		inset: 1.65rem 1.5rem 1.65rem auto;
		width: 26%;
		border-block: 1px solid color-mix(in srgb, var(--diagram-line) 30%, transparent);
		background: repeating-linear-gradient(
			90deg,
			color-mix(in srgb, var(--diagram-line) 24%, transparent) 0 1px,
			transparent 1px 6px
		);
		mask-image: linear-gradient(90deg, transparent, black 30%);
	}
	.free-gap {
		grid-column: 3;
		grid-row: 4;
		position: relative;
		display: flex;
		align-items: center;
		padding-inline: clamp(1rem, 3vw, 2rem);
		border-left: 2px solid var(--accent);
		background: linear-gradient(
			90deg,
			color-mix(in srgb, var(--accent) 7%, transparent),
			transparent
		);
	}
	.free-gap > div:first-child {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.free-gap strong {
		color: var(--accent);
		font-size: 0.88rem;
		font-weight: 500;
		line-height: 1.25;
	}
	.free-gap span {
		color: var(--muted);
		font-size: 0.7rem;
		line-height: 1.4;
	}
	.air-lines {
		position: absolute;
		inset: 0 1.5rem 0 auto;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.5rem;
		width: 23%;
	}
	.air-lines i {
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent,
			color-mix(in srgb, var(--accent) 55%, transparent)
		);
	}
	.air-lines i:nth-child(2) {
		width: 80%;
		margin-left: auto;
	}
	.connector-spacing {
		position: relative;
		grid-column: 4;
		grid-row: 1 / 6;
		align-self: start;
		height: calc(var(--slot-pitch) * 4);
		margin: calc(var(--slot-pitch) / 2) 0 0 1.5rem;
		border-left: 1px solid var(--diagram-line);
	}
	.connector-spacing::before,
	.connector-spacing::after {
		content: '';
		position: absolute;
		left: -0.3rem;
		width: 0.6rem;
		height: 1px;
		background: var(--diagram-line);
	}
	.connector-spacing::before {
		top: 0;
	}
	.connector-spacing::after {
		bottom: 0;
	}
	.connector-spacing > div {
		position: absolute;
		top: 50%;
		left: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		transform: translateY(-50%);
	}
	.connector-spacing strong {
		font: 400 2.7rem/1 var(--serif);
	}
	.connector-spacing span {
		color: var(--muted);
		font: 0.69rem/1.55 var(--mono);
	}
	.slot-reading {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem 2rem;
		margin-top: 1.6rem;
		color: var(--muted);
		font: 0.69rem/1.6 var(--mono);
	}
	.slot-reading > span {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
	}
	.slot-reading i {
		display: inline-block;
		width: 0.75rem;
		height: 0.35rem;
	}
	.connector-key {
		background: var(--accent);
	}
	.gap-key {
		border: 1px solid var(--accent);
	}
	.slot-reading .mobile-spacing {
		display: none;
	}
	.slot-layout figcaption {
		max-width: 85ch;
		margin-top: 1rem;
		color: var(--muted);
		font: 0.74rem/1.75 var(--sans);
	}
	@media (max-width: 760px) {
		.slot-layout {
			--rail-width: 5rem;
		}
		.slot-view {
			grid-template-columns: 1.8rem var(--rail-width) minmax(0, 1fr) 6.5rem;
		}
		.connector-spacing {
			margin-left: 1rem;
		}
		.connector-spacing > div {
			left: 0.75rem;
		}
		.cooler-fins,
		.air-lines {
			display: none;
		}
	}
	@media (max-width: 560px) {
		.slot-layout {
			--rail-width: 4.2rem;
			--slot-pitch: 3.4rem;
			margin-block: 1.5rem 2rem;
		}
		.slot-heading {
			align-items: start;
			flex-direction: column;
			gap: 0.8rem;
			margin-bottom: 1.5rem;
		}
		.slot-link-note {
			font-size: 0.69rem;
			text-align: left;
		}
		.slot-view {
			grid-template-columns: 1.35rem var(--rail-width) minmax(0, 1fr);
		}
		.slot-axis {
			gap: 0.4rem;
			font-size: 0.69rem;
		}
		.slot-axis span:first-child {
			width: calc(var(--rail-width) + 1rem);
		}
		.board-socket {
			gap: 0.3rem;
		}
		.board-socket span {
			font-size: 0.69rem;
		}
		.board-socket i {
			width: 1.7rem;
		}
		.board-edge {
			font-size: 0.69rem;
			margin-right: 0.25rem;
		}
		.physical-gpu {
			padding: 1rem 0.8rem;
			gap: 0.55rem;
		}
		.physical-gpu strong {
			font-size: 1.3rem;
		}
		.gpu-model {
			font-size: 0.7rem;
		}
		.free-gap {
			padding-inline: 0.75rem;
		}
		.free-gap strong {
			font-size: 0.78rem;
		}
		.free-gap span {
			font-size: 0.69rem;
		}
		.connector-spacing {
			display: none;
		}
		.slot-reading {
			flex-direction: column;
			gap: 0.55rem;
		}
		.slot-reading .mobile-spacing {
			display: inline-flex;
		}
	}
</style>

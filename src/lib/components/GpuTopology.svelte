<figure class="topology">
	<figcaption class="topology-caption">
		<span>Logical connection</span><strong>Two CPU-connected GPUs</strong>
	</figcaption>
	<div class="cpu"><span>PCIe host bridge</span><strong>Ryzen 9 9950X</strong></div>
	<div class="branch" aria-hidden="true"><span></span><span></span></div>
	<div class="gpu-pair">
		<div>
			<span class="lane">PCIe 4.0 ×8</span><strong>ASUS Strix</strong><span>RTX 3090 · 24 GB</span>
		</div>
		<div>
			<span class="lane">PCIe 4.0 ×8</span><strong>Zotac Trinity</strong><span
				>RTX 3090 · 24 GB</span
			>
		</div>
	</div>
	<p class="bridge-note">No NVLink bridge</p>
	<p>
		Both cards share the PCIe host path. Enabling peer access changes how software transfers data;
		it does not add lanes or join the two memory pools.
	</p>
	<p class="reading-note">
		Recorded under load on 5 September 2026. Physical topology and driver support are separate
		facts.
	</p>
</figure>

<style>
	.topology {
		padding: 1.7rem 0;
	}
	.topology-caption {
		margin: 0 0 2rem;
	}
	.topology-caption > span {
		display: block;
		color: var(--gold);
		font: 0.66rem/1.5 var(--mono);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	.topology-caption strong {
		display: block;
		margin-top: 0.5rem;
		color: var(--ink);
		font: 400 1.65rem/1.2 var(--serif);
	}
	.cpu {
		width: 72%;
		margin: 0 auto;
		padding: 1.2rem 1rem;
		border: 1px solid var(--gold);
		text-align: center;
		background: #c9ab7208;
	}
	.cpu span {
		display: block;
		color: var(--muted);
		font: 0.65rem/1.6 var(--mono);
	}
	.cpu strong {
		display: block;
		margin-top: 0.25rem;
		color: var(--ink);
		font: 400 1.25rem/1.3 var(--serif);
	}
	.branch {
		display: flex;
		position: relative;
		width: 52%;
		height: 4rem;
		margin: auto;
		padding-top: 2rem;
	}
	.branch::before {
		content: '';
		position: absolute;
		left: 50%;
		top: 0;
		height: 2rem;
		border-left: 1px solid var(--gold);
	}
	.branch span {
		width: 50%;
		border-top: 1px solid var(--accent);
	}
	.branch span:first-child {
		border-left: 1px solid var(--accent);
	}
	.branch span:last-child {
		border-right: 1px solid var(--accent);
	}
	.gpu-pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}
	.gpu-pair > div {
		padding: 1rem 0.6rem;
		border: 1px solid var(--line);
		text-align: center;
	}
	.gpu-pair span {
		display: block;
		color: var(--muted);
		font: 0.65rem/1.6 var(--mono);
	}
	.gpu-pair .lane {
		margin-bottom: 0.7rem;
		color: var(--accent);
	}
	.gpu-pair strong {
		display: block;
		color: var(--ink);
		font: 400 1.2rem/1.2 var(--serif);
		margin-bottom: 0.4rem;
	}
	.topology .bridge-note {
		margin-top: 1rem;
		text-align: center;
		color: var(--gold);
		font: 0.65rem/1.5 var(--mono);
	}
	.topology > p {
		margin-top: 1.5rem;
		color: var(--muted);
		font: 0.92rem/1.8 var(--sans);
	}
	.topology .reading-note {
		font-size: 0.75rem;
	}
	@media (max-width: 30rem) {
		.gpu-pair {
			gap: 0.5rem;
		}
		.gpu-pair strong {
			font-size: 1.05rem;
		}
		.gpu-pair span {
			font-size: 0.6rem;
		}
	}
</style>

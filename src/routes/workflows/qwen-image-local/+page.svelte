<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
	import { qwenModelFiles } from '$lib/editorial/workflows';
</script>

<Seo
	title="Qwen-Image 2512 on an RTX 3090 — A local image workflow"
	description="A practical account of creating local images with Qwen-Image 2512 in ComfyUI: model files, a first generation, deliberate iteration and the limits of the saved record."
	path="/workflows/qwen-image-local"
	image="/editorial/workflows/q_fashion.jpg"
	type="article"
	tags={['Workflows']}
/>

<article class="workflow-story">
	<a class="workflow-breadcrumb" href={resolve('/blog#make-a-world')}>← Creative workflows</a>
	<div class="workflow-story-head">
		<p class="eyebrow">Field record / Image generation</p>
		<h1 class="page-title">Qwen-Image 2512.<br /><em>From text to a world.</em></h1>
		<p class="lede">
			Before animating the cloak or opening a portal, get the image right. This is the local
			Qwen-Image process behind the Mechanimous visual experiments.
		</p>
		<div class="meta-line">
			<span>By Zenith Runeblade</span>
			<span>Qwen-Image 2512 · FP8</span>
			<span>1 × RTX 3090 · 24 GB</span>
			<time datetime="2026-11-04">Notes: 4 November 2026</time>
		</div>
		<ArticleTags tags={['workflows']} />
	</div>

	<dl class="workflow-brief">
		<div>
			<dt>Start with</dt>
			<dd>An existing ComfyUI setup with GPU access. The three model files are listed below.</dd>
		</div>
		<div>
			<dt>Leave with</dt>
			<dd>A chosen still, its saved workflow and a record for the next iteration.</dd>
		</div>
		<div>
			<dt>The record</dt>
			<dd>One RTX 3090 · 24 GB. The original hero’s exact still prompt is missing.</dd>
		</div>
	</dl>

	<figure>
		<div class="workflow-image-triptych">
			<img
				src={asset('/editorial/workflows/q_fashion.jpg')}
				alt="AI-generated fashion portrait on a city street"
				width="600"
				height="600"
			/>
			<img
				src={asset('/editorial/workflows/q_mage.jpg')}
				alt="AI-generated dark-haired mage holding a glowing book beside a purple portal"
				width="720"
				height="720"
			/>
			<img
				src={asset('/editorial/workflows/q_hood.jpg')}
				alt="AI-generated hooded fantasy character with blue magical light"
				width="600"
				height="600"
			/>
		</div>
		<figcaption>
			Three selected Qwen-Image examples generated locally on an RTX 3090. These are creative
			outputs, not a comparison of models or a claim about every generation.
		</figcaption>
	</figure>

	<div class="workflow-reading">
		<nav class="workflow-contents" aria-label="On this page">
			<p class="eyebrow">In this workflow</p>
			<ol>
				<li><a href="#the-setup">01 / The setup</a></li>
				<li><a href="#model-files">02 / The model files</a></li>
				<li><a href="#first-image">03 / The first image</a></li>
				<li><a href="#iteration">04 / Refine with intent</a></li>
				<li><a href="#keep-the-record">05 / Keep the record</a></li>
				<li><a href="#when-it-stops">06 / When it stops</a></li>
			</ol>
			<a class="workflow-contents-build" href={resolve('/build')}>The machine behind it ↗</a>
		</nav>

		<div class="workflow-body">
			<section id="the-setup" aria-labelledby="setup-heading">
				<p class="eyebrow">01 / Start with a working baseline</p>
				<h2 id="setup-heading">One job. One card.</h2>
				<p>
					The image work runs in ComfyUI on a Linux workstation, with Podman providing the container
					runtime and NVIDIA CDI exposing the GPUs. The machine has two RTX 3090s, but these image
					examples were generated on one 24 GB card. Two cards do not automatically form a single 48
					GB device.
				</p>
				<p>
					Start with an installation that can see the GPU and load a plain Qwen workflow. Keep the
					first experiment small: one image, one prompt, no additional control workflows. Once that
					works, there is a useful baseline to return to when an experiment fails.
				</p>
				<details class="workflow-disclosure">
					<summary>Inspect the recorded container setup</summary>
					<div>
						<p>
							The initial image notes used ComfyUI 0.8.2 and PyTorch 2.9.1+cu128 in a Podman
							container named <code>comfyui</code>. These commands inspect that existing container;
							they do not install a new environment.
						</p>
						<pre><code
								>podman logs --tail 80 comfyui
podman exec comfyui find /opt/comfyui/models -maxdepth 3 -type f -name '*.safetensors'</code
							></pre>
						<p>
							The successful launch reported a CUDA RTX 3090 device and a running server. The model
							folder inside the container must contain the three completed files below. The initial
							launch needed a writable model mount because its image created folders and changed
							their ownership on startup.
						</p>
						<p>
							The later video setup used a different model-path arrangement. Keep each launch record
							with its own image and configuration.
						</p>
					</div>
				</details>
				<div class="workflow-callout">
					<p class="eyebrow">What this page covers</p>
					<p>
						Model selection, composition and iteration in an existing ComfyUI setup. It follows a
						recorded local experiment; it is not a fresh installation test for every operating
						system or driver version.
					</p>
				</div>
			</section>

			<section id="model-files" aria-labelledby="files-heading">
				<p class="eyebrow">02 / Load the right pieces</p>
				<h2 id="files-heading">Three files, different jobs.</h2>
				<p>
					The recorded setup uses the explicit <strong>Qwen-Image 2512 FP8</strong> checkpoint, with
					its text encoder and VAE from the
					<a href="https://huggingface.co/Comfy-Org/Qwen-Image_ComfyUI"
						>Comfy-Org model repository</a
					>. Check the filenames as well as the model family: the older generic Qwen checkpoint name
					is a different selection.
				</p>
				<div class="workflow-file-list" aria-label="Model files used in the recorded setup">
					{#each qwenModelFiles as model (model.file)}
						<div class="workflow-file-row">
							<strong>{model.role}</strong>
							<span class="workflow-file-size">≈ {model.size}</span>
							<code>{model.file}</code>
							<small>{model.folder}</small>
						</div>
					{/each}
				</div>
				<p>
					Those are approximate file sizes, not a measurement of peak VRAM. Put the completed files
					in the matching ComfyUI model folders and confirm that the workflow’s selectors can find
					all three. An unfinished download in a cache directory is not a usable checkpoint.
				</p>
			</section>

			<section id="first-image" aria-labelledby="first-heading">
				<p class="eyebrow">03 / Make one complete image</p>
				<h2 id="first-heading">Give the frame a job.</h2>
				<p>
					For the Mechanimous hero, the picture had to establish a world while leaving room for a
					website. The brief included a dark cosmic background, a clear character silhouette, a
					book, a portal and deliberate negative space for the page copy.
				</p>
				<ol>
					<li>
						<strong>Open a baseline workflow.</strong> Start from the
						<a href="https://docs.comfy.org/tutorials/image/qwen/qwen-image"
							>official ComfyUI Qwen Image guide</a
						>
						and select the three model files above. Check which generation branch is connected before
						submitting the job.
					</li>
					<li>
						<strong>Choose the frame before the details.</strong> The recorded wide hero experiment used
						the template’s 16:9 preset at 1664 × 928. A portrait composition needs its own visual decisions;
						cropping a wide image is not always enough.
					</li>
					<li>
						<strong>Describe the subject, space and light.</strong> Decide what the viewer should notice
						first, where the subject belongs, and which parts must stay clear. For this world, icy blue
						and deep purple helped connect the character, book and portal.
					</li>
					<li>
						<strong>Generate and inspect the full frame.</strong> Look at silhouette, hands, object continuity
						and the background. A good small preview can still contain details that become distracting
						at the size where you will use it.
					</li>
				</ol>
				<div class="workflow-callout">
					<p class="eyebrow">A gap in the record</p>
					<p>
						The exact original Qwen prompt for the published hero still was not preserved. The
						composition notes above describe the process; they are not a recovered prompt or a
						promise to reproduce the same image.
					</p>
				</div>
			</section>

			<section id="iteration" aria-labelledby="iteration-heading">
				<p class="eyebrow">04 / Change one decision at a time</p>
				<h2 id="iteration-heading">Refine with intent.</h2>
				<p>
					Write down the reason for the next generation. Perhaps the silhouette is lost, the portal
					competes with the subject, or the frame leaves no place for text. Change that decision,
					then compare the new result with the previous one. When everything changes at once, the
					result is much harder to learn from.
				</p>
				<p>
					The local template exposed a normal 2512 branch and a separate four-step Lightning branch.
					Both could run when queued. If you use the Lightning branch, check its additional model
					requirements and settings; do not assume the normal branch’s configuration transfers
					unchanged. This page makes no timed comparison between them.
				</p>
				<h3>Choose the still before animating it</h3>
				<p>
					A settled still gives the next stage a clear visual reference. For an animated character,
					resolve the costume, face, objects and composition here. Then the video prompt can
					concentrate on movement instead of trying to solve the design again.
				</p>
			</section>

			<section id="keep-the-record" aria-labelledby="record-heading">
				<p class="eyebrow">05 / Make the experiment reusable</p>
				<h2 id="record-heading">Keep more than the image.</h2>
				<p>
					Save the workflow JSON beside the output, together with the prompt, seed, model filenames
					and the settings you changed. Keep the original image before converting it for the web. A
					small note explaining why one version won is often as useful as the technical settings.
				</p>
				<p>
					If you time a generation, record what the timer includes. Loading a model and generating
					with an already loaded model answer different questions. The
					<a href={resolve('/benchmarks')}>Benchmarks section</a> keeps measurements separate from observations
					across everyday runs.
				</p>
				<p>
					<a href={asset('/editorial/workflows/experiment-record.md')} download
						>Download a blank experiment record <span aria-hidden="true">↓</span></a
					>. Fill it in beside your workflow and outputs: the one change you made, the result, and
					what any recorded timing includes.
				</p>
			</section>

			<section id="when-it-stops" aria-labelledby="stops-heading">
				<p class="eyebrow">06 / Return to the baseline</p>
				<h2 id="stops-heading">When the next run fails.</h2>
				<ul>
					<li>
						<strong>The model is missing from the selector.</strong> Check the completed file’s name and
						model folder. In a container setup, check what the container can actually see, not only what
						exists on the host.
					</li>
					<li>
						<strong>The GPU disappears inside the container.</strong> The first local Podman attempt hit
						a device-access issue when the image switched users. Verify GPU access and the container’s
						user/group mapping separately before changing the workflow.
					</li>
					<li>
						<strong>The job runs out of memory.</strong> Return to one image on one GPU, reduce resolution
						or batch size, and remove additional loaded models. A second installed card does not automatically
						give this job more VRAM.
					</li>
				</ul>
			</section>

			<div class="workflow-source-note">
				<p>
					<strong>About this account.</strong> Based on the local Qwen/Podman setup notes, the November
					2026 image examples and the Mechanimous hero record. The initial image notes recorded ComfyUI
					0.8.2 and PyTorch 2.9.1+cu128; those identify that experiment, not a current compatibility guarantee.
					The displayed images are AI-generated.
				</p>
			</div>
		</div>
	</div>

	<div class="workflow-next">
		<div>
			<p class="eyebrow">The next experiment</p>
			<h2>The frame is ready. Let it breathe.</h2>
		</div>
		<a class="button" href={resolve('/workflows/image-to-video-local')}
			>Continue to image → video <span aria-hidden="true">↗</span></a
		>
	</div>
</article>

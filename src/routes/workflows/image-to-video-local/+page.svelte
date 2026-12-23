<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import ArticleTags from '$lib/components/ArticleTags.svelte';
	import { mobileLoopSettings } from '$lib/editorial/workflows';

	const mobileMotionPrompt = `A living, atmospheric 6-second seamless idle loop of the robot-lich holding the Hexanomicon.

The robot-lich moves with a slow natural idle rhythm. Its whole body gently sways in the cold mountain wind, with subtle movement through the shoulders, torso, arms and legs. The raised mechanical hand moves slightly with small natural finger articulation, but it does not cast or produce any magical energy.

The long torn cloak, hanging fabric and loose robe edges flow visibly in smooth overlapping waves. The Soulstones at the belt react naturally to the body and cloth movement with a small delayed sway, while their existing green eye light remains unchanged.

The Hexanomicon stays securely held by the character but moves naturally together with the supporting arm. Its open pages gently lift, flutter and settle. Cyan runes and soft magical particles emanate exclusively from the open pages of the book. The energy slowly rises directly above the Hexanomicon, curls gently around the pages and dissolves into the air. No energy travels toward or emerges from the raised hand.

The dimensional portal remains in its original shape and position while its purple and electric-blue interior energy slowly flows and ripples. Light moves gently along the fractured edges, and nearby fragments drift only slightly.

Cold mist below the character and between the mountain peaks slowly rolls sideways and curls around the rocks. The distant sky and mountains remain coherent and stable.

The hood remains a completely dark faceless void with no eyes. All movement is fluid, natural and continuously overlapping. The body, hand, cloak, book, portal energy, fragments and mountain mist smoothly return to their original state by the final frame, creating a seamless idle loop.`;
</script>

<Seo
	title="From a Qwen image to LTX-2.5 video — A local creative workflow"
	description="Animate a chosen still with LTX-2.5 in ComfyUI. Watch local examples, download the archived mobile hero workflow and inspect its model files, saved prompt and settings."
	path="/workflows/image-to-video-local"
	image="/editorial/workflows/q_mage.jpg"
	type="article"
	tags={['Workflows']}
/>

<article class="workflow-story">
	<a class="workflow-breadcrumb" href={resolve('/blog#make-a-world')}>← Creative workflows</a>
	<div class="workflow-story-head">
		<p class="eyebrow">Field record / Image to video</p>
		<h1 class="page-title">LTX-2.5.<br /><em>From still to motion.</em></h1>
		<p class="lede">
			The composition is already there. Now work on the wind, the fabric, the light and the pause
			between movements. A local path from a Qwen image to an LTX-2.5 video.
		</p>
		<div class="meta-line">
			<span>By Zenith Runeblade</span>
			<span>LTX-2.5 · ComfyUI</span>
			<span>1 × RTX 3090 · 24 GB</span>
			<time datetime="2026-11-04">Examples: 4 November 2026</time>
		</div>
		<ArticleTags tags={['workflows']} />
	</div>

	<dl class="workflow-brief">
		<div>
			<dt>Start with</dt>
			<dd>
				<a href={resolve('/workflows/qwen-image-local')}>A chosen image</a> and a working LTX-2.5 template
				in ComfyUI.
			</dd>
		</div>
		<div>
			<dt>Leave with</dt>
			<dd>
				A reviewed motion test, plus the <a href="#site-loop">archived hero workflow</a>,
				replacement frame and import steps.
			</dd>
		</div>
		<div>
			<dt>The record</dt>
			<dd>I2V experiments and the later First &amp; Last Frame hero are separate results.</dd>
		</div>
	</dl>

	<div class="workflow-film-stage">
		<figure>
			<p class="eyebrow">01 / The chosen still</p>
			<img
				src={asset('/editorial/workflows/q_mage.jpg')}
				alt="A dark-haired mage holding a glowing book beside a purple portal"
				width="720"
				height="720"
			/>
			<figcaption>Qwen-Image 2512 establishes the subject and composition.</figcaption>
		</figure>
		<figure>
			<p class="eyebrow">02 / The motion experiment</p>
			<video
				class="workflow-film"
				width="720"
				height="396"
				controls
				muted
				playsinline
				preload="none"
				poster={asset('/editorial/workflows/q_mage.jpg')}
				aria-label="Locally generated LTX-2.5 image-to-video example of the mage"
				aria-describedby="i2v-caption"
			>
				<source src={asset('/editorial/workflows/v_i2v.mp4')} type="video/mp4" />
				Your browser does not support this video.
			</video>
			<figcaption id="i2v-caption">
				A local LTX-2.5 image-to-video example from the November notes. Press play to inspect the
				motion; the still on the left is its visual starting point.
			</figcaption>
		</figure>
	</div>

	<div class="workflow-reading">
		<nav class="workflow-contents" aria-label="On this page">
			<p class="eyebrow">In this workflow</p>
			<ol>
				<li><a href="#choose-the-path">01 / Choose the path</a></li>
				<li><a href="#motion-brief">02 / Describe the motion</a></li>
				<li><a href="#first-test">03 / Make a small test</a></li>
				<li><a href="#review">04 / Review the movement</a></li>
				<li><a href="#site-loop">05 / Download the hero workflow</a></li>
				<li><a href="#text-to-video">06 / Starting from text</a></li>
			</ol>
			<a class="workflow-contents-build" href={resolve('/build')}>The machine behind it ↗</a>
		</nav>

		<div class="workflow-body">
			<section id="choose-the-path" aria-labelledby="path-heading">
				<p class="eyebrow">01 / Separate the creative decisions</p>
				<h2 id="path-heading">Design first. Then move.</h2>
				<p>
					Qwen makes the still. LTX receives that image as a visual reference and generates
					movement. This lets me decide on the character, costume, book and portal before working on
					how they move. The input guides the output; it does not guarantee that every detail will
					stay intact.
				</p>
				<p>
					The recorded video setup uses ComfyUI with the LTX-2.5 distilled INT8 transformer, its
					projected Gemma text encoder and the video/audio VAEs. The workflow and model selectors
					must agree. The optional prompt-enhancer encoder is a separate component, not a substitute
					for the main text encoder.
				</p>
				<details class="workflow-disclosure">
					<summary>Inspect the archived mobile workflow’s model files</summary>
					<div>
						<p>
							These four primary files are selected by the archived First &amp; Last Frame graph
							available below. Match its exact selectors; a different template can require a
							different model set.
						</p>
						<div class="workflow-file-list">
							<div class="workflow-file-row">
								<strong>Distilled transformer</strong><code
									>ltx-2.5-22b-distilled-transformer-comfy-int8-convrot.safetensors</code
								><small>models/diffusion_models/</small>
							</div>
							<div class="workflow-file-row">
								<strong>Main text encoder</strong><code
									>gemma4-12b-with-proj-ltx-2.5-comfy-int8-convrot.safetensors</code
								><small>models/text_encoders/</small>
							</div>
							<div class="workflow-file-row">
								<strong>Video &amp; audio VAEs</strong><code
									>ltx-2.5-video-vae-bf16.safetensors<br />ltx-2.5-audio-vae-bf16.safetensors</code
								><small>models/vae/</small>
							</div>
						</div>
						<p>
							The optional prompt enhancer uses <code>gemma4_e2b_it_bf16.safetensors</code> from the
							separate
							<a href="https://huggingface.co/Comfy-Org/gemma-4">Comfy-Org Gemma repository</a>. It
							does not replace the main projected encoder. Prompt enhancement was disabled in the
							recorded mobile render.
						</p>
						<p>
							The broader local model catalogue also contained a duration-head patch and a latent
							upscaler. This archived graph references neither. If a selector is empty, verify the
							completed file and the path visible inside ComfyUI before changing the graph.
						</p>
					</div>
				</details>
				<ul>
					<li>
						<strong>Image to Video:</strong> start from one chosen image and describe its movement.
					</li>
					<li><strong>Text to Video:</strong> describe a new scene without an image anchor.</li>
					<li>
						<strong>First &amp; Last Frame:</strong> supply deliberate visual endpoints for a transition
						or loop experiment.
					</li>
				</ul>
				<p>
					In ComfyUI’s Templates, the local notes use the <strong>LTX-2.5: Image to Video</strong>
					template for the first test. The model files came from the
					<a href="https://huggingface.co/Lightricks/LTX-2.5">Lightricks LTX-2.5 repository</a>.
				</p>
			</section>

			<section id="motion-brief" aria-labelledby="motion-heading">
				<p class="eyebrow">02 / Write a motion brief</p>
				<h2 id="motion-heading">Describe what changes.</h2>
				<p>
					Load the approved Qwen still in the first-frame input. Then describe movement and
					stability: what moves, how much it moves, and what should remain still. For this
					experiment the camera stays fixed, while the cloak, book light and portal carry the
					motion.
				</p>
				<blockquote class="workflow-prompt">
					Very subtle cinematic motion. The mage remains in the same position and keeps the same
					face, costume and composition. His cloak moves gently in a cold mountain wind. Blue runes
					slowly rise from the Hexanomicon and orbit around him. The purple rift pulses softly with
					faint light. His breathing is almost imperceptible. Stable camera, no zoom, no camera
					movement, no scene cut, no new objects, no text.
				</blockquote>
				<p>
					This prompt is preserved in the initial experiment notes. It is a starting motion brief,
					not a verified recipe for reproducing the sample above or the final site animation pixel
					for pixel.
				</p>
			</section>

			<section id="first-test" aria-labelledby="test-heading">
				<p class="eyebrow">03 / Learn from a small render</p>
				<h2 id="test-heading">Keep the first question small.</h2>
				<p>
					The initial notes propose a three-second test at 24 fps, with prompt enhancement disabled
					and a 16:9 frame at 0.5–0.6 megapixels. These are starting settings from the workflow
					notes, not the recorded settings of every video on this page.
				</p>
				<ol>
					<li>
						<strong>Confirm the selected still.</strong> Check that the input node contains the intended
						image, not a previous experiment.
					</li>
					<li>
						<strong>Check the model selectors.</strong> Missing files or a mismatched encoder should be
						resolved before tuning the prompt.
					</li>
					<li>
						<strong>Run the short test.</strong> Ask whether the movement is useful and whether the subject
						stays coherent.
					</li>
					<li>
						<strong>Keep the reference stable.</strong> Change one setting or one part of the motion brief
						before the next run.
					</li>
				</ol>
				<p>
					Once the movement works, the notes suggest trying a longer five-second clip and 0.9
					megapixels. Keep the successful smaller version: it is your comparison point, not a
					disposable preview.
				</p>
			</section>

			<section id="review" aria-labelledby="review-heading">
				<p class="eyebrow">04 / Watch what the model invented</p>
				<h2 id="review-heading">Review the quiet details.</h2>
				<p>
					Watch the hands, the book’s edges and the boundary of the portal. Do objects keep their
					shape? Does the camera creep forward even though the brief asks it to stay still? Does
					light appear somewhere that was meant to remain dark? A striking first frame is only the
					beginning of a usable clip.
				</p>
				<p>
					For a loop, watch the transition from the last frame back to the first several times. A
					matching composition can still have a visible jump in motion or brightness. Keep the
					workflow, input image, seed and output together so a successful version does not become a
					mystery later.
				</p>
				<div class="workflow-callout">
					<p class="eyebrow">A useful limit</p>
					<p>
						These clips show that a local creative workflow produced an output. They do not
						establish repeatability, average render time or comparative model quality. Those
						questions need a defined test and a saved run record.
					</p>
				</div>
			</section>

			<section id="site-loop" aria-labelledby="loop-heading">
				<p class="eyebrow">05 / A separate, recorded result</p>
				<h2 id="loop-heading">The loop on this site.</h2>
				<p>
					The published mobile hero used the <strong>First &amp; Last Frame to Video</strong>
					workflow, with the same still in both frame inputs. That is a later, separate result from the
					introductory I2V example above. Its saved video metadata records the following setup.
				</p>
				<div class="workflow-downloads" aria-label="Archived workflow files">
					<a href={asset('/editorial/workflows/mechanimous-mobile-ltx-workflow.json')} download
						>Download the ComfyUI workflow <span aria-hidden="true">↓</span></a
					>
					<a href={asset('/mechanimous-mobile-frame.webp')} download
						>Download the replacement frame <span aria-hidden="true">↓</span></a
					>
				</div>
				<p class="archive-status">
					An archived recorded workflow, extracted unchanged from the published video. It has not
					been rerendered or validated as a ready-to-run setup for your environment. <a
						href="#reuse-archive">Read the import steps below</a
					>.
				</p>
				<div class="table-wrap">
					<table class="workflow-settings">
						<caption class="eyebrow">Recorded mobile hero settings</caption>
						<tbody>
							{#each mobileLoopSettings as setting (setting[0])}
								<tr><th scope="row">{setting[0]}</th><td>{setting[1]}</td></tr>
							{/each}
						</tbody>
					</table>
				</div>
				<p>
					The final motion brief keeps the hood dark, limits the magical particles to the book, lets
					the cloak and belt move gently, and asks the pose, light and atmosphere to return to their
					starting state. The original Qwen still prompt was not preserved; the animation record
					does not fill that gap.
				</p>
				<details class="workflow-disclosure">
					<summary>Read the saved mobile motion prompt</summary>
					<div>
						<p>
							This is the exact motion prompt preserved in the published mobile video metadata. It
							belongs to the First &amp; Last Frame render in the table above.
						</p>
						<blockquote class="workflow-prompt saved-prompt">{mobileMotionPrompt}</blockquote>
					</div>
				</details>
				<figure>
					<video
						class="workflow-film workflow-mobile-film"
						width="720"
						height="1280"
						controls
						muted
						playsinline
						preload="none"
						poster={asset('/mechanimous-mobile-frame.webp')}
						aria-label="The published six-second portrait Mechanimous hero animation"
						aria-describedby="mobile-loop-caption"
					>
						<source src={asset('/mechanimous-mobile-hero.mp4')} type="video/mp4" />
						Your browser does not support this video.
					</video>
					<figcaption id="mobile-loop-caption">
						The actual portrait hero asset. Its first and last frame inputs use the same
						composition; the table above belongs to this recorded render.
					</figcaption>
				</figure>

				<h3 id="reuse-archive">Reuse the archived graph.</h3>
				<p>
					The JSON contains the full workflow, including its 39-node embedded subgraph. Model
					weights are separate. The original input was <code>mechanimous-mobile-frame.png</code>;
					its PNG bytes are not included. The downloadable WebP is a replacement image, so this is
					not a promise of an identical rerender.
				</p>
				<ol>
					<li>
						<strong>Import the JSON into ComfyUI.</strong> Drag the downloaded workflow onto the
						canvas. Keep a separate copy before experimenting. The large node is
						<strong>First &amp; Last Frame to Video (LTX-2.5)</strong>; its internal graph is
						included.
					</li>
					<li>
						<strong>Replace both image inputs.</strong> Upload/select
						<code>mechanimous-mobile-frame.webp</code>
						in <strong>Load First Frame</strong> and again in <strong>Load Last Frame</strong>. Both
						archived nodes still name the absent PNG. Do not leave either input pointing at it.
					</li>
					<li>
						<strong>Resolve the real requirements.</strong> Confirm the four primary model selectors
						listed above. The archived prompt-enhancer branch also names
						<code>gemma4_e2b_it_bf16.safetensors</code>, with enhancement disabled. Every recorded
						processing node declares <code>comfy-core</code>; the archive declares no external
						custom-node package. If nodes are missing, inspect ComfyUI’s import/startup errors and
						confirm support for those core nodes and
						<a href="https://docs.comfy.org/interface/features/subgraph">subgraphs</a> before queuing.
					</li>
					<li>
						<strong>Check the outer node’s values.</strong> Confirm 720 × 1280, six seconds, 24 fps, the
						seed in the table and prompt enhancement off. The exposed inputs override several internal
						template defaults. Preserve those links when inspecting the inner graph.
					</li>
					<li>
						<strong>Render, then keep the new record.</strong> Queue one run after the inputs and
						selectors resolve. The saved output prefix is <code>video/ltx2.5_flf2v</code>. Review
						the first-to-last transition and save your updated workflow with the replacement image
						and output.
					</li>
				</ol>
				<p>
					Use the <a href={resolve('/workflows/qwen-image-local#keep-the-record')}
						>experiment record from the image workflow</a
					> to keep your changes and observations with the new render.
				</p>
				<details class="workflow-disclosure">
					<summary>Archive provenance &amp; compatibility boundaries</summary>
					<div>
						<p>
							The download preserves the video’s <code>workflow</code> metadata payload without edits:
							seven top-level nodes plus one 39-node subgraph. No private paths, credentials, email addresses
							or IP addresses were found in the review; no sanitization was needed.
						</p>
						<p>
							The recorded frontend version is <code>1.49.6</code>. Individual nodes retain
							different version stamps; these are provenance, not a tested minimum version or a
							complete environment lockfile. The later setup notes record ComfyUI 0.33.2 separately.
						</p>
						<p>
							Original template notes still mention robot-hand sample images, and internal nodes
							retain template defaults. For this archived hero, use the replacement frame in both
							image nodes and the values on the outer subgraph. The archive is intentionally
							unchanged.
						</p>
						<p>
							<a
								href={asset('/editorial/workflows/mechanimous-mobile-ltx-workflow.provenance.json')}
								download
								>Download the provenance and SHA-256 hashes <span aria-hidden="true">↓</span></a
							>
						</p>
					</div>
				</details>
			</section>

			<section id="text-to-video" aria-labelledby="text-heading">
				<p class="eyebrow">06 / Another direction</p>
				<h2 id="text-heading">What if there is no still?</h2>
				<p>
					Text to Video starts with a description of the entire scene. It is a useful separate
					experiment when I am exploring atmosphere or movement without a chosen character image.
					The sample below is one local T2V output, not another version of the I2V render at the top
					of this page.
				</p>
				<figure>
					<video
						class="workflow-film"
						width="720"
						height="406"
						controls
						muted
						playsinline
						preload="none"
						poster={asset('/editorial/workflows/t2v-poster.svg')}
						aria-label="Locally generated LTX-2.5 text-to-video fantasy scene"
						aria-describedby="t2v-caption"
					>
						<source src={asset('/editorial/workflows/v_t2v.mp4')} type="video/mp4" />
						Your browser does not support this video.
					</video>
					<figcaption id="t2v-caption">
						A separate text-to-video experiment generated locally. The opening title card is an
						interface label, not a generated frame or an input image.
					</figcaption>
				</figure>
			</section>

			<div class="workflow-source-note">
				<p>
					<strong>About this account.</strong> The introductory process comes from the local ComfyUI video
					notes; the samples come from the November 2026 image-and-video guide. The final mobile loop
					settings come from the saved hero metadata recorded in the Mechanimous repository. All displayed
					creative media is AI-generated. No render-time benchmark is published here.
				</p>
			</div>
		</div>
	</div>

	<div class="workflow-next">
		<div>
			<p class="eyebrow">From the experiment to the site</p>
			<h2>See the scene in use.</h2>
		</div>
		<nav class="workflow-next-links" aria-label="Continue from the video workflow">
			<a class="button" href={resolve('/')}
				>Enter the finished scene <span aria-hidden="true">↗</span></a
			>
			<a href={resolve('/build')}>Inspect the workstation <span aria-hidden="true">↗</span></a>
			<a href="#reuse-archive"
				>Return to the archive import steps <span aria-hidden="true">↑</span></a
			>
		</nav>
	</div>
</article>

<style>
	.workflow-next-links {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.65rem;
		font-size: 0.85rem;
		line-height: 1.6;
	}
	.workflow-next-links > a:not(.button) {
		color: var(--muted);
		text-underline-offset: 0.25em;
	}
	.workflow-next-links > a:hover {
		color: var(--accent);
	}
	.workflow-downloads {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.75rem;
		margin: 1.5rem 0 0.9rem;
	}
	.workflow-downloads a {
		display: inline-flex;
		align-items: center;
		gap: 0.8rem;
		padding-block: 0.65rem;
		border-bottom: 1px solid var(--accent);
		color: var(--accent);
		font: 0.85rem/1.7 var(--sans);
		text-decoration: none;
	}
	.workflow-body p.archive-status {
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.8;
	}
	.archive-status a {
		display: inline-block;
	}
	#reuse-archive {
		scroll-margin-top: 7rem;
	}
</style>

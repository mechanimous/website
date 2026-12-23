export const workflows = [
	{
		id: 'qwen-image-local',
		number: '01',
		kind: 'Image',
		title: 'Give the image a world to live in.',
		subtitle: 'Local image generation with Qwen-Image 2512',
		description:
			'From a clear visual brief to a finished still. The model files, first run and iteration process behind the Mechanimous image experiments.',
		href: '/workflows/qwen-image-local',
		image: '/editorial/workflows/q_fashion.jpg',
		imageAlt: 'AI-generated fashion portrait of a woman on a city street',
		imageSize: 600,
		pipeline: 'Text → image',
		model: 'Qwen-Image 2512',
		machine: '1 × RTX 3090',
		date: '2026-11-04'
	},
	{
		id: 'image-to-video-local',
		number: '02',
		kind: 'Video',
		title: 'The frame is ready. Let it breathe.',
		subtitle: 'From a Qwen still to motion with LTX-2.5',
		description:
			'Animate a Qwen still with LTX-2.5. Inspect the motion experiments, then download the archived ComfyUI workflow and replacement frame behind the site’s mobile loop.',
		href: '/workflows/image-to-video-local',
		image: '/editorial/workflows/q_mage.jpg',
		imageAlt: 'AI-generated mage holding a luminous book beside a purple portal',
		imageSize: 720,
		pipeline: 'Image → video',
		model: 'LTX-2.5',
		machine: '1 × RTX 3090',
		date: '2026-11-04'
	}
] as const;

export const qwenModelFiles = [
	{
		role: 'Diffusion model',
		file: 'qwen_image_2512_fp8_e4m3fn.safetensors',
		folder: 'models/diffusion_models/',
		size: '20.4 GB'
	},
	{
		role: 'Text encoder',
		file: 'qwen_2.5_vl_7b_fp8_scaled.safetensors',
		folder: 'models/text_encoders/',
		size: '9.4 GB'
	},
	{
		role: 'VAE',
		file: 'qwen_image_vae.safetensors',
		folder: 'models/vae/',
		size: '254 MB'
	}
] as const;

export const mobileLoopSettings = [
	['Workflow', 'LTX-2.5 First & Last Frame to Video'],
	['Transformer', 'Distilled 22B INT8'],
	['Frame inputs', 'The same mobile still in both inputs'],
	['Resolution', '720 × 1280'],
	['Duration', '6 seconds'],
	['Frame rate', '24 fps'],
	['Seed', '1065326121348583'],
	['Prompt enhancement', 'Disabled']
] as const;

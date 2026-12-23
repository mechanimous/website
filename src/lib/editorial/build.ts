export const workstationParts = [
	{
		part: 'Upper GPU',
		model: 'ASUS ROG Strix RTX 3090',
		detail: '24 GB VRAM · upper card'
	},
	{
		part: 'Lower GPU',
		model: 'Zotac RTX 3090 Trinity',
		detail: '24 GB VRAM · lower card'
	},
	{
		part: 'Processor',
		model: 'AMD Ryzen 9 9950X',
		detail: '16 cores · integrated graphics for the display'
	},
	{
		part: 'Motherboard',
		model: 'ASRock X870E Taichi',
		detail: 'Both GPUs measured at PCIe Gen4 x8'
	},
	{
		part: 'Memory',
		model: '96 GB DDR5',
		detail: 'Configured at DDR5-5600 · F5-6800J3446FG48GX2-TZ5RK'
	},
	{
		part: 'Linux drive',
		model: 'Samsung 990 PRO · 2 TB',
		detail: 'NVMe SSD'
	},
	{
		part: 'Windows drive',
		model: 'Samsung 990 EVO Plus · 2 TB',
		detail: 'NVMe SSD'
	},
	{
		part: 'Bulk storage',
		model: 'WD Red Plus · 4 TB',
		detail: 'HDD · WD40EFPX'
	},
	{
		part: 'Power supply',
		model: 'Thermaltake Toughpower TF1 · 1550 W',
		detail: '1550 W rated capacity'
	},
	{
		part: 'Case',
		model: 'Lian Li O11D EVO RGB',
		detail: 'Two GPUs with one free case-slot position between them'
	},
	{
		part: 'CPU cooler',
		model: 'Thermalright Phantom Spirit 120 SE ARGB',
		detail: 'Air cooling'
	}
] as const;

export const repairObservations = [
	{ metric: 'LACT “VRAM” channel', before: '96.4 °C', after: '84.5 °C' },
	{ metric: 'GPU hotspot', before: '103.4 °C', after: '91.5 °C' },
	{ metric: 'Reported VRAM − core', before: '26.3 °C', after: '6.5 °C' },
	{ metric: 'Hotspot − core', before: '33.3 °C', after: '13.5 °C' }
] as const;

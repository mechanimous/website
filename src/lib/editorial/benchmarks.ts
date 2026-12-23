/** Editorial extracts of three dated, first-party reports. These are not raw-run reanalyses. */
export const benchmarkModel = 'Qwen3.8-27B';
export const benchmarkEngine = 'vLLM 0.27.2rc1.dev77';
export const benchmarkQuantization = 'W8A16';

export const benchmarkSources = {
	p2p: {
		title: 'P2P on two RTX 3090 GPUs — results, 10 September 2026',
		date: '2026-09-10',
		sha256: 'e828d0c5d609b91dd11c1694227d7fb5a051ea4c02bd4b92f0a7c29ee4192123'
	},
	airflow: {
		title: 'Automatic motherboard airflow on two RTX 3090 GPUs',
		date: '2026-09-13',
		sha256: '977d2eb52f80bfea2dc88a653ce197e22ef63fbceb709364f1aa7825b7ddaff6'
	},
	power: {
		title: '250, 260, 270 or 280 W: a fine comparison with automatic cooling',
		date: '2026-09-14',
		sha256: '03d2ef1806788d5bd71902e9d64571c778e0285eba76448969c654e3a081a4e6'
	}
} as const;

export const p2pResults = [
	{
		id: 'cold-8k',
		label: 'Cold 8K',
		context: 8192,
		cache: 'Cold',
		n: 4,
		before: 1529.59,
		enabled: 1668.04,
		after: 1521.89,
		prefillChange: 9.33,
		decodeChange: 2.36,
		ttftChange: -8.49
	},
	{
		id: 'cold-32k',
		label: 'Cold 32K',
		context: 32768,
		cache: 'Cold',
		n: 4,
		before: 1412.01,
		enabled: 1534.07,
		after: 1401.2,
		prefillChange: 9.06,
		decodeChange: 1.73,
		ttftChange: -8.29
	},
	{
		id: 'cold-64k',
		label: 'Cold 64K',
		context: 65536,
		cache: 'Cold',
		n: 4,
		before: 1284.81,
		enabled: 1382.62,
		after: 1278.08,
		prefillChange: 7.87,
		decodeChange: 1.98,
		ttftChange: -7.29
	},
	{
		id: 'hot-8k',
		label: 'Hot 8K',
		context: 8192,
		cache: 'Hot',
		n: 5,
		before: 614.72,
		enabled: 662.16,
		after: 638.81,
		prefillChange: 5.42,
		decodeChange: 2.41,
		ttftChange: -5.52
	},
	{
		id: 'hot-32k',
		label: 'Hot 32K',
		context: 32768,
		cache: 'Hot',
		n: 5,
		before: 1107.19,
		enabled: 1185.21,
		after: 1115.16,
		prefillChange: 6.73,
		decodeChange: 1.99,
		ttftChange: -5.66
	},
	{
		id: 'hot-64k',
		label: 'Hot 64K',
		context: 65536,
		cache: 'Hot',
		n: 5,
		before: 989.43,
		enabled: 1046.82,
		after: 998.89,
		prefillChange: 5.27,
		decodeChange: 1.52,
		ttftChange: -4.81
	}
] as const;

/** Client time to first token, in seconds; separate arm medians from the same report. */
export const p2pFirstToken = [
	{ context: '8K', before: 5.31, enabled: 4.87, after: 5.34 },
	{ context: '32K', before: 23.17, enabled: 21.33, after: 23.35 },
	{ context: '64K', before: 51.0, enabled: 47.4, after: 51.27 }
] as const;

/** Reported percentage ranges against the opening and closing 250 W controls, not CIs. */
export const powerTradeoffs = [
	{
		watts: 260,
		prefill: [2.22, 2.27],
		decode: [0.6, 0.88],
		coldEnergy: [1.69, 1.89],
		thinkingEnergy: [2.72, 2.82]
	},
	{
		watts: 270,
		prefill: [4.02, 4.07],
		decode: [1.42, 1.54],
		coldEnergy: [3.77, 3.98],
		thinkingEnergy: [6.08, 6.19]
	},
	{
		watts: 280,
		prefill: [5.43, 5.48],
		decode: [1.85, 2.02],
		coldEnergy: [6.35, 6.56],
		thinkingEnergy: [9.1, 9.2]
	}
] as const;

export const powerResults = [
	{
		id: 'fine-0-250',
		watts: 250,
		label: '250 W · opening control',
		prefill: 1407.84,
		seconds64k: 50.389,
		seconds128k: 115.621,
		codeDecode: 90.89,
		thinkingDecode: 79.98,
		hotspot: 91
	},
	{
		id: 'fine-1-270',
		watts: 270,
		label: '270 W',
		prefill: 1464.47,
		seconds64k: 48.534,
		seconds128k: 111.516,
		codeDecode: 92.29,
		thinkingDecode: 81.15,
		hotspot: 93
	},
	{
		id: 'fine-2-260',
		watts: 260,
		label: '260 W',
		prefill: 1439.09,
		seconds64k: 49.347,
		seconds128k: 113.334,
		codeDecode: 91.49,
		thinkingDecode: 80.62,
		hotspot: 92
	},
	{
		id: 'fine-3-280',
		watts: 280,
		label: '280 W',
		prefill: 1484.3,
		seconds64k: 47.911,
		seconds128k: 110.068,
		codeDecode: 92.69,
		thinkingDecode: 81.45,
		hotspot: 95
	},
	{
		id: 'fine-4-250',
		watts: 250,
		label: '250 W · closing control',
		prefill: 1407.16,
		seconds64k: 50.417,
		seconds128k: 115.991,
		codeDecode: 90.95,
		thinkingDecode: 79.95,
		hotspot: 91
	}
] as const;

/** Thermal means and observed maxima within the three retained cold64 request windows per arm. */
export const airflowThermals = [
	{
		id: 'upper-core',
		label: 'Upper core',
		originalMean: 73.25,
		originalMax: 75.0,
		automaticMean: 69.24,
		automaticMax: 71.0,
		change: -4.01
	},
	{
		id: 'upper-hotspot',
		label: 'Upper hotspot',
		originalMean: 91.74,
		originalMax: 94.0,
		automaticMean: 88.19,
		automaticMax: 90.0,
		change: -3.55
	},
	{
		id: 'upper-vram',
		label: 'Upper LACT VRAM channel',
		originalMean: 84.74,
		originalMax: 87.0,
		automaticMean: 81.19,
		automaticMax: 83.0,
		change: -3.55
	},
	{
		id: 'lower-core',
		label: 'Lower core',
		originalMean: 64.19,
		originalMax: 66.0,
		automaticMean: 62.38,
		automaticMax: 64.0,
		change: -1.81
	},
	{
		id: 'lower-hotspot',
		label: 'Lower hotspot',
		originalMean: 75.28,
		originalMax: 77.0,
		automaticMean: 73.47,
		automaticMax: 75.0,
		change: -1.81
	},
	{
		id: 'lower-vram',
		label: 'Lower LACT VRAM channel',
		originalMean: 69.81,
		originalMax: 72.0,
		automaticMean: 67.9,
		automaticMax: 70.0,
		change: -1.91
	},
	{
		id: 'cpu-guard',
		label: 'CPU Tctl/CCD guard maximum',
		originalMean: 64.68,
		originalMax: 70.5,
		automaticMean: 61.21,
		automaticMax: 62.5,
		change: -3.47
	}
] as const;

/** Median rates from three retained repetitions; descriptive changes, not isolated speed claims. */
export const airflowPerformance = [
	{
		id: 'cold64-prefill',
		label: 'Cold 65429-token input',
		metric: 'Prefill',
		original: 1396.78,
		automatic: 1400.54,
		change: 0.27
	},
	{
		id: 'cold64-decode',
		label: '256 tokens after long input',
		metric: 'Decode',
		original: 65.98,
		automatic: 65.31,
		change: -1.02
	},
	{
		id: 'prose-decode',
		label: '512-token prose',
		metric: 'Decode',
		original: 65.57,
		automatic: 64.8,
		change: -1.18
	},
	{
		id: 'code-decode',
		label: '512-token code',
		metric: 'Decode',
		original: 90.74,
		automatic: 89.89,
		change: -0.93
	}
] as const;

export type BenchmarkRow = {
	id: string;
	campaign: 'P2P transport' | 'Power limits' | 'Automatic airflow';
	path:
		| '/benchmarks/rtx-3090-p2p'
		| '/benchmarks/rtx-3090-power-limits'
		| '/benchmarks/rtx-3090-airflow';
	date: string;
	task: 'Text';
	model: string;
	engine: string;
	quantization: string;
	context: '8K' | '32K' | '64K';
	contextRank: number;
	cache: 'Cold' | 'Hot';
	powerWattsPerGpu: number;
	peerAccess: 'On' | 'Off';
	scenario: string;
	prefill: number;
	evidence: 'Measured';
};

const common = {
	task: 'Text',
	model: benchmarkModel,
	engine: benchmarkEngine,
	quantization: benchmarkQuantization,
	evidence: 'Measured'
} as const;

export const benchmarkRows: BenchmarkRow[] = [
	...p2pResults.map((row) => ({
		...common,
		id: `p2p-${row.id}`,
		campaign: 'P2P transport' as const,
		path: '/benchmarks/rtx-3090-p2p' as const,
		date: benchmarkSources.p2p.date,
		context: `${row.context / 1024}K` as BenchmarkRow['context'],
		contextRank: row.context / 1024,
		cache: row.cache,
		powerWattsPerGpu: 250,
		peerAccess: 'On' as const,
		scenario: `${row.label} · P2P enabled arm`,
		prefill: row.enabled
	})),
	...[
		{ id: 'original', label: 'Original board policy', prefill: 1396.78 },
		{ id: 'automatic', label: 'Automatic board curve', prefill: 1400.54 }
	].map((row) => ({
		...common,
		id: `airflow-${row.id}`,
		engine: 'vLLM · pinned container, version not specified in the airflow extract',
		campaign: 'Automatic airflow' as const,
		path: '/benchmarks/rtx-3090-airflow' as const,
		date: benchmarkSources.airflow.date,
		context: '64K' as const,
		contextRank: 64,
		cache: 'Cold' as const,
		powerWattsPerGpu: 250,
		peerAccess: 'On' as const,
		scenario: `Cold 64K · ${row.label}`,
		prefill: row.prefill
	})),
	...powerResults.map((row) => ({
		...common,
		id: `power-${row.id}`,
		campaign: 'Power limits' as const,
		path: '/benchmarks/rtx-3090-power-limits' as const,
		date: benchmarkSources.power.date,
		context: '64K' as const,
		contextRank: 64,
		cache: 'Cold' as const,
		powerWattsPerGpu: row.watts,
		peerAccess: 'On' as const,
		scenario: `Cold 64K · ${row.label}`,
		prefill: row.prefill
	}))
];

export function formatRate(value: number) {
	return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatChange(value: number) {
	return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
}

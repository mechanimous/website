import {
	benchmarkRows,
	benchmarkModel,
	benchmarkEngine,
	benchmarkQuantization,
	type BenchmarkRow
} from './benchmarks';

/** Categories describe the measured task, not every capability of a model. */
export const benchmarkModalities = [
	{
		id: 'llms',
		label: 'LLMs',
		task: 'Text in, text out',
		note: 'Text inference: prompt processing, generation and response time.'
	},
	{
		id: 'vision',
		label: 'Vision LLMs',
		task: 'Understanding images',
		note: 'Image understanding, visual questions and document reading. No vision-input measurements are recorded yet.'
	},
	{
		id: 'image',
		label: 'Image generation',
		task: 'Making images',
		note: 'Image models belong here, including Qwen-Image. The existing Qwen-Image 2512 article documents a workflow; it is not a timed benchmark.'
	},
	{
		id: 'audio',
		label: 'Audio',
		task: 'Speech & sound',
		note: 'Speech-to-text and text-to-speech will be separate tasks, with language and dataset kept alongside each result. No audio measurements are recorded yet.'
	},
	{
		id: 'video',
		label: 'Video generation',
		task: 'Making motion',
		note: 'Video generation belongs here. The existing LTX-2.5 article includes a real render and workflow, but no controlled performance comparison.'
	}
] as const;

type ModalityId = (typeof benchmarkModalities)[number]['id'];
type Choice = { id: string; label: string };

/** Only configurations with actual measurements enter this catalogue. */
export type BenchmarkProfile = {
	modality: ModalityId;
	model: Choice;
	engine: Choice & { version: string };
	quant: Choice;
	identityNote: string;
	executionNote: string;
	precisionNote: string;
	rows: BenchmarkRow[];
};

export const benchmarkProfiles: BenchmarkProfile[] = [
	{
		modality: 'llms',
		model: { id: 'qwen3-8-27b', label: benchmarkModel },
		engine: {
			id: 'vllm',
			label: 'vLLM',
			version: `${benchmarkEngine.replace(/^vLLM /, '')} · P2P / power`
		},
		quant: { id: 'w8a16', label: benchmarkQuantization },
		identityNote: 'Recorded model/API name; the P2P report identifies the qwen3_5 architecture.',
		executionNote: '2 × RTX 3090 · TP2 · MTP3 · one sequence at a time',
		precisionNote:
			'W8A16 describes weights and activations. P2P and airflow also record FP8 KV cache; consult each study for its full settings.',
		rows: benchmarkRows
	}
];

export const benchmarkStudies = [
	{
		campaign: 'P2P transport',
		conditions: 'p2p',
		path: '/benchmarks/rtx-3090-p2p',
		title: 'GPU peer transfers',
		question: 'Does the communication path change inference speed?',
		result: '+7.9–9.3%',
		metric: 'cold-prefill throughput',
		limit: 'Four matched OFF → ON → OFF triplets per cold context; smaller decode gains.'
	},
	{
		campaign: 'Power limits',
		conditions: 'power',
		path: '/benchmarks/rtx-3090-power-limits',
		title: '250–280 W per GPU',
		question: 'How much speed does the extra power buy?',
		result: '50.4 → 47.9 s',
		metric: 'cold64 request time, 250 → 280 W',
		limit: 'About 5.5% more prefill throughput with 6.35–6.56% more GPU energy on that request.'
	},
	{
		campaign: 'Automatic airflow',
		conditions: 'airflow',
		path: '/benchmarks/rtx-3090-airflow',
		title: 'Case airflow',
		question: 'Can the case fans help the upper GPU?',
		result: '−3.55 °C',
		metric: 'mean upper hotspot, retained cold64 windows',
		limit: 'Unchanged 250 W limits. Historical two-arm comparison; little change in speed.'
	}
] as const;

export type PrefillOrder = 'newest' | 'prefill-desc' | 'prefill-asc' | 'context';

/** A rate order stays within a study, nominal context and cache state. */
export function groupPrefillRows(rows: BenchmarkRow[], order: PrefillOrder) {
	const groups = new Map<string, { id: string; rows: BenchmarkRow[] }>();
	for (const row of rows) {
		const id = `${row.campaign}-${row.context}-${row.cache}`;
		const group = groups.get(id) ?? { id, rows: [] };
		group.rows.push(row);
		groups.set(id, group);
	}
	return [...groups.values()]
		.sort((a, b) => {
			const left = a.rows[0];
			const right = b.rows[0];
			if (order === 'context' && left.contextRank !== right.contextRank) {
				return left.contextRank - right.contextRank;
			}
			return (
				right.date.localeCompare(left.date) ||
				left.campaign.localeCompare(right.campaign) ||
				left.contextRank - right.contextRank ||
				left.cache.localeCompare(right.cache)
			);
		})
		.map((group) => ({
			...group,
			rows: group.rows.sort((a, b) => {
				if (order === 'prefill-desc') return b.prefill - a.prefill;
				if (order === 'prefill-asc') return a.prefill - b.prefill;
				return 0;
			})
		}));
}

export function catalogueSelection(params: URLSearchParams) {
	const modality =
		benchmarkModalities.find((item) => item.id === params.get('modality')) ??
		benchmarkModalities[0];
	const profiles = benchmarkProfiles.filter((item) => item.modality === modality.id);
	const unique = <T extends Choice>(items: T[]) => [
		...new Map(items.map((item) => [item.id, item])).values()
	];
	const models = unique(profiles.map((item) => item.model));
	const model = models.find((item) => item.id === params.get('model')) ?? models[0];
	const modelProfiles = profiles.filter((item) => item.model.id === model?.id);
	const engines = unique(modelProfiles.map((item) => item.engine));
	const engine = engines.find((item) => item.id === params.get('engine')) ?? engines[0];
	const engineProfiles = modelProfiles.filter((item) => item.engine.id === engine?.id);
	const quants = unique(engineProfiles.map((item) => item.quant));
	const quant = quants.find((item) => item.id === params.get('quant')) ?? quants[0];
	const profile = engineProfiles.find((item) => item.quant.id === quant?.id);
	return { modality, models, model, engines, engine, quants, quant, profile };
}

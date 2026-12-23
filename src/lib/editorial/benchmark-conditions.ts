/** Dated campaign conditions, not the workstation's current settings. */
const retainedFirmware = {
	value: 'Existing firmware retained',
	detail:
		'No VBIOS change during this campaign. The 10 September check recorded 32 GiB BAR1 per GPU and VBIOS 94.02.42.80.9F on both cards; this campaign did not report a fresh BAR1 check.'
};

export const benchmarkConditions = {
	p2p: {
		power: '250 W / GPU',
		powerDetail: 'The upper and lower cards each stayed at 250 W in B1, C and B2.',
		peerAccess: 'Off → On → Off',
		peerDetail:
			'NCCL transport: SHM/direct → P2P/IPC → SHM/direct. The P2P-patched NVIDIA Open 610.57.04 driver and GSP stayed active in every arm.',
		firmware: {
			value: '32 GiB BAR1 / GPU',
			detail:
				'ReBAR mapping checked on 10 September. Both cards reported VBIOS 94.02.42.80.9F; firmware stayed unchanged throughout the comparison.'
		},
		cooling: 'The established GPU fan curves stayed fixed.',
		changed: 'Only the NCCL peer-transport setting changed between arms.'
	},
	airflow: {
		power: '250 W / GPU',
		powerDetail: 'The upper and lower cards each stayed at 250 W under both fan policies.',
		peerAccess: 'On in both arms',
		peerDetail:
			'P2P/IPC worked in both directions. The driver stayed unchanged; this comparison did not switch the P2P unlock on or off.',
		firmware: retainedFirmware,
		cooling: 'LACT GPU fan curves stayed fixed; the motherboard fan policy changed.',
		changed: 'Only the motherboard fan policy changed: automatic control → original policy.'
	},
	power: {
		power: '250 → 270 → 260 → 280 → 250 W / GPU',
		powerDetail: 'Chronological visit order. The same limit was set on both cards at each visit.',
		peerAccess: 'On at every limit',
		peerDetail:
			'P2P stayed enabled across all five visits. The patched NVIDIA Open 610.57.04 driver and kernel stayed unchanged.',
		firmware: retainedFirmware,
		cooling:
			'The same v4 automatic cooling policy stayed active; its fan speeds could respond to the higher heat load.',
		changed: 'Only the symmetric per-GPU power limit changed between visits.'
	}
} as const;

export type BenchmarkStudyId = keyof typeof benchmarkConditions;

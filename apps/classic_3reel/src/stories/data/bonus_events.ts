export default {
	reveal: {
		type: 'reveal',
		board: [
			[
				{ name: 'L1' },
				{ name: 'S', scatter: true },
				{ name: 'L3' },
				{ name: 'L3' },
				{ name: 'S', scatter: true },
			],
			[
				{ name: 'H2' },
				{ name: 'L3' },
				{ name: 'L3' },
				{ name: 'S', scatter: true },
				{ name: 'L1' },
			],
			[{ name: 'H2' }, { name: 'H1' }, { name: 'H3' }, { name: 'L3' }, { name: 'L3' }],
		],
		paddingPositions: [34, 8, 23],
		gameType: 'basegame',
		anticipation: [0, 0, 1],
	},
	setTotalWin: { type: 'setTotalWin', amount: 0 },
	finalWin: { type: 'finalWin', amount: 0 },
	winInfo: {
		type: 'winInfo',
		totalWin: 1550,
		wins: [
			{
				symbol: 'H1',
				kind: 3,
				win: 1000,
				positions: [
					{ reel: 0, row: 3 },
					{ reel: 1, row: 3 },
					{ reel: 2, row: 3 },
				],
				meta: {
					lineIndex: 3,
					multiplier: 1,
					winWithoutMult: 1000,
					globalMult: 1,
					lineMultiplier: 1,
				},
			},
			{
				symbol: 'H2',
				kind: 3,
				win: 500,
				positions: [
					{ reel: 0, row: 1 },
					{ reel: 1, row: 2 },
					{ reel: 2, row: 3 },
				],
				meta: {
					lineIndex: 4,
					multiplier: 1,
					winWithoutMult: 500,
					globalMult: 1,
					lineMultiplier: 1,
				},
			},
			{
				symbol: 'L3',
				kind: 3,
				win: 50,
				positions: [
					{ reel: 0, row: 3 },
					{ reel: 1, row: 2 },
					{ reel: 2, row: 1 },
				],
				meta: { lineIndex: 5, multiplier: 1, winWithoutMult: 50, globalMult: 1, lineMultiplier: 1 },
			},
		],
	},
	setWin: { type: 'setWin', amount: 50, winLevel: 2 },
	freeSpinTrigger: {
		type: 'freeSpinTrigger',
		totalFs: 10,
		positions: [
			{ reel: 0, row: 2 },
			{ reel: 1, row: 3 },
			{ reel: 2, row: 1 },
		],
	},
	updateFreeSpin: { type: 'updateFreeSpin', amount: 0, total: 10 },
	freeSpinEnd: { type: 'freeSpinEnd', amount: 26550, winLevel: 7 },
	freeSpinRetrigger: {
		type: 'freeSpinRetrigger',
		totalFs: 15,
		positions: [
			{ reel: 0, row: 3 },
			{ reel: 1, row: 2 },
			{ reel: 2, row: 2 },
		],
	},
	wincap: { type: 'wincap', amount: 50000 },
};

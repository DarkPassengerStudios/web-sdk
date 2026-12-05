import _ from 'lodash';

import type { RawSymbol, SymbolState } from './types';

export const SYMBOL_SIZE = 120;

export const REEL_PADDING = 0.53;

// initial board (padded top and bottom)
export const INITIAL_BOARD: RawSymbol[][] = [
	[{ name: 'L2' }, { name: 'H1' }, { name: 'L3' }, { name: 'H2' }, { name: 'L1' }],
	[{ name: 'H3' }, { name: 'L1' }, { name: 'W' }, { name: 'L2' }, { name: 'H1' }],
	[{ name: 'L3' }, { name: 'H2' }, { name: 'L1' }, { name: 'S' }, { name: 'L2' }],
];

export const BOARD_DIMENSIONS = { x: INITIAL_BOARD.length, y: INITIAL_BOARD[0].length - 2 };

export const BOARD_SIZES = {
	width: SYMBOL_SIZE * BOARD_DIMENSIONS.x,
	height: SYMBOL_SIZE * BOARD_DIMENSIONS.y,
};

export const BACKGROUND_RATIO = 2039 / 1000;
export const PORTRAIT_BACKGROUND_RATIO = 1242 / 2208;
const PORTRAIT_RATIO = 800 / 1422;
const LANDSCAPE_RATIO = 1600 / 900;
const DESKTOP_RATIO = 1422 / 800;

const DESKTOP_HEIGHT = 800;
const LANDSCAPE_HEIGHT = 900;
const PORTRAIT_HEIGHT = 1422;
export const DESKTOP_MAIN_SIZES = { width: DESKTOP_HEIGHT * DESKTOP_RATIO, height: DESKTOP_HEIGHT };
export const LANDSCAPE_MAIN_SIZES = {
	width: LANDSCAPE_HEIGHT * LANDSCAPE_RATIO,
	height: LANDSCAPE_HEIGHT,
};
export const PORTRAIT_MAIN_SIZES = {
	width: PORTRAIT_HEIGHT * PORTRAIT_RATIO,
	height: PORTRAIT_HEIGHT,
};

export const HIGH_SYMBOLS = ['H1', 'H2', 'H3'];

export const INITIAL_SYMBOL_STATE: SymbolState = 'static';

const SPIN_OPTIONS_SHARED = {
	reelBounceBackSpeed: 0.15,
	reelSpinSpeedBeforeBounce: 4,
	reelPaddingMultiplierNormal: 1.2,
	reelPaddingMultiplierAnticipated: 10,
	reelSpinDelay: 145,
};

export const SPIN_OPTIONS_DEFAULT = {
	...SPIN_OPTIONS_SHARED,
	reelPreSpinSpeed: 2,
	reelSpinSpeed: 3,
	reelBounceSizeMulti: 0.3,
};

export const SPIN_OPTIONS_FAST = {
	...SPIN_OPTIONS_SHARED,
	reelPreSpinSpeed: 5,
	reelSpinSpeed: 5,
	reelBounceSizeMulti: 0.05,
};

export const MOTION_BLUR_VELOCITY = 31;

export const zIndexes = {
	background: {
		backdrop: -3,
		normal: -2,
		feature: -1,
	},
};

// Pirate symbols: every state uses a flat sprite. 'pulse' plays a short bounce on a glowing
// version of the symbol (see SymbolSpritePulse.svelte) and then reports complete.
const sprite = (key: string, size: number) => ({
	type: 'sprite',
	assetKey: key,
	sizeRatios: { width: size, height: size },
});
const pulse = (key: string, size: number) => ({
	type: 'pulse',
	assetKey: key,
	sizeRatios: { width: size, height: size },
});

const pirateSymbol = (name: string, size: number, pulseOnLand = false) => {
	const key = `pirate_${name.toLowerCase()}`;
	const staticInfo = sprite(key, size);
	return {
		explosion: staticInfo,
		win: pulse(`${key}_win`, size),
		postWinStatic: staticInfo,
		static: staticInfo,
		spin: staticInfo,
		land: pulseOnLand ? pulse(`${key}_win`, size) : staticInfo,
	};
};

export const SYMBOL_INFO_MAP = {
	H1: pirateSymbol('H1', 0.92),
	H2: pirateSymbol('H2', 0.92),
	H3: pirateSymbol('H3', 0.92),
	L1: pirateSymbol('L1', 0.88),
	L2: pirateSymbol('L2', 0.88),
	L3: pirateSymbol('L3', 0.88),
	W: pirateSymbol('W', 0.96, true),
	S: pirateSymbol('S', 0.96, true),
} as const;

export const SCATTER_LAND_SOUND_MAP = {
	1: 'sfx_scatter_stop_1',
	2: 'sfx_scatter_stop_2',
	3: 'sfx_scatter_stop_3',
	4: 'sfx_scatter_stop_4',
	5: 'sfx_scatter_stop_5',
} as const;

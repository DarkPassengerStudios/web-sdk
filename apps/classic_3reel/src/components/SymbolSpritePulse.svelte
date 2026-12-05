<script lang="ts">
	// A sprite that does a short "bounce" (grow, settle, grow, settle) and then calls oncomplete.
	// Used for win and land states of the pirate symbols, which are flat images rather than Spine animations.
	import { Sprite } from 'pixi-svelte';
	import { onDestroy } from 'svelte';

	import { getSymbolInfo } from '../game/utils';
	import { SYMBOL_SIZE } from '../game/constants';

	type Props = {
		x?: number;
		y?: number;
		symbolInfo: ReturnType<typeof getSymbolInfo>;
		oncomplete?: () => void;
		loop?: boolean;
	};

	const DURATION = 700; // ms for one cycle
	const props: Props = $props();

	let scale = $state(1);
	let frame: number | undefined;
	let start: number | undefined;

	const tick = (now: number) => {
		start ??= now;
		const t = (now - start) / DURATION;
		if (t >= 1) {
			scale = 1;
			props.oncomplete?.();
			if (props.loop) {
				start = now;
				frame = requestAnimationFrame(tick);
			}
			return;
		}
		// two bumps per cycle, easing back to 1
		scale = 1 + 0.16 * Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t * 0.5);
		frame = requestAnimationFrame(tick);
	};

	$effect(() => {
		props.symbolInfo;
		start = undefined;
		if (frame) cancelAnimationFrame(frame);
		frame = requestAnimationFrame(tick);
	});

	onDestroy(() => {
		if (frame) cancelAnimationFrame(frame);
	});
</script>

<Sprite
	x={props.x}
	y={props.y}
	anchor={0.5}
	key={props.symbolInfo.assetKey}
	width={SYMBOL_SIZE * props.symbolInfo.sizeRatios.width * scale}
	height={SYMBOL_SIZE * props.symbolInfo.sizeRatios.height * scale}
/>

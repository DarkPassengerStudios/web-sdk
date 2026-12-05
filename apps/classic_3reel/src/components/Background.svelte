<script lang="ts">
	import { Rectangle, Sprite } from 'pixi-svelte';
	import { FadeContainer } from 'components-pixi';
	import { SECOND } from 'constants-shared/time';

	import { getContext } from '../game/context';

	// Background images are 1920x1080. Scale them to cover the whole canvas (cropping the edges if needed).
	const BG_WIDTH = 1920;
	const BG_HEIGHT = 1080;

	const context = getContext();
	const cover = $derived.by(() => {
		const { width, height } = context.stateLayoutDerived.canvasSizes();
		const scale = Math.max(width / BG_WIDTH, height / BG_HEIGHT);
		return {
			x: width / 2,
			y: height / 2,
			width: BG_WIDTH * scale,
			height: BG_HEIGHT * scale,
		};
	});
	const showBaseBackground = $derived(context.stateGame.gameType === 'basegame');
	const showFeatureBackground = $derived(context.stateGame.gameType === 'freegame');
</script>

<Rectangle {...context.stateLayoutDerived.canvasSizes()} backgroundColor={0x000000} zIndex={-3} />

<!-- night sea for the base game -->
<FadeContainer show={showBaseBackground} duration={SECOND} zIndex={-2}>
	<Sprite key="pirate_bg_base" anchor={0.5} {...cover} />
</FadeContainer>

<!-- golden sunset for free spins -->
<FadeContainer show={showFeatureBackground} duration={SECOND} zIndex={-1}>
	<Sprite key="pirate_bg_free" anchor={0.5} {...cover} />
</FadeContainer>

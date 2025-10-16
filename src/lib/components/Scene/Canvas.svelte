<script lang="ts">
	import { Canvas } from '@threlte/core';
	import Scene from './Scene.svelte';
	import { Studio } from '@threlte/studio';
	import { World, Debug } from '@threlte/rapier';

	let debug = $state(true);
</script>

<Canvas>
	<!-- <Studio> -->

	<World>
		{#if debug}
			<Debug />
		{/if}
		<Scene />
	</World>
	<!-- </Studio> -->
</Canvas>

<script lang="ts">
	import { T } from '@threlte/core';
	import Hero from '../hero/HeroScene.svelte';
	import { Stars } from '@threlte/extras';
	import Lights from '../hero/Lights.svelte';
	import { hiddeHero } from '$lib/stores/stores';
	import Map from './Game/map/Map.svelte';
	import Player from './Game/player/Player.svelte';
	import Object from './Game/object/Object.svelte';
	import Witch from './Game/enemies/Witch.svelte';
	import type { RigidBody as RapierRigidBody } from '@dimforge/rapier3d-compat';

	let objectRigidBody: RapierRigidBody | undefined = $state<RapierRigidBody>();
</script>

<T.PerspectiveCamera
	makeDefault
	position={[11.2087, 17.9896, 34]}
	oncreate={(ref) => {
		ref;
	}}
	rotation={[-0.1968, 0.5089, 0.072]}
	filmOffset={0}
	filmGauge={6.8}
	near={0.83}
	fov={78.75}
	zoom={1.4}
	far={5600}
	renderOrder={2}
/>

<!-- <T.DirectionalLight position={[0, 10, 10]} />
  -->

<Stars depth={100} count={500} />
<Lights />
{#if $hiddeHero === false}
	<Hero />
{:else}
	<Map />
	<Player />
	<Witch position={[10, 1, 10]} />
	<Object position={[15, 1, 10]} rotation={[0, 0, 0]} />
	<Object position={[10, 1, 10]} rotation={[0, 0, 0]} />
	<Object position={[5, 1, 10]} rotation={[0, 0, 0]} />
{/if}

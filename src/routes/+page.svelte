<script lang="ts">
	import Canvas from '$lib/components/Scene/Canvas.svelte';
	import HeroText from '$lib/components/hero/HeroText.svelte';
	import { hiddeHero, gameWon, playerHealth, playerIsDead } from '$lib/stores/stores';
</script>

{#if !$hiddeHero}
	<HeroText />
{/if}

<div class="h-screen w-full bg-black">
	<Canvas />

	<!-- Health Bar -->
	<div class="absolute top-4 left-4 bg-black bg-opacity-50 p-4 rounded">
		<div class="text-white text-sm mb-2">Vida: {$playerHealth}/100</div>
		<div class="w-48 h-4 bg-gray-700 rounded">
			<div
				class="h-full bg-red-500 rounded transition-all duration-300"
				style="width: {$playerHealth}%"
			></div>
		</div>
	</div>

	<!-- Death Screen -->
	{#if $playerIsDead}
		<div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75">
			<div class="text-center text-white">
				<h1 class="text-6xl font-bold mb-4 text-red-500">¡Has Muerto!</h1>
				<p class="text-xl">Respawneando en 2 segundos...</p>
			</div>
		</div>
	{/if}

	<!-- Victory Screen -->
	{#if $gameWon}
		<div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75">
			<div class="text-center text-white">
				<h1 class="text-6xl font-bold mb-4">¡Victoria!</h1>
				<p class="text-xl">Has depositado todos los objetos en la base.</p>
			</div>
		</div>
	{/if}
</div>

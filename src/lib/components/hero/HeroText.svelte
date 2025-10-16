<script lang="ts">
	import { onMount } from 'svelte';
	import { useWallet } from '$lib/hooks/useWallet';
	const { address, connectWallet } = useWallet();
	import { hiddeHero } from '$lib/stores/stores';

	function handleConnect() {
		connectWallet();
	}

	function handlePlay() {
		hiddeHero.set(true);
	}

	onMount(() => {
		// Any additional setup can go here
	});
</script>

<div class="fixed z-10 text-white pointer-events-none select-none">
	<div class="ml-48 lg:ml-96 mt-12 flex items-center h-screen">
		<div class="max-w-2xl relative">
			<!-- Animated background elements -->
			<div class="absolute inset-0 pointer-events-none">
				<div
					class="absolute top-0 left-0 w-32 h-32 bg-orange-500/10 rounded-full blur-xl animate-pulse"
				></div>
				<div
					class="absolute bottom-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-lg animate-pulse delay-1000"
				></div>
				<div
					class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-red-500/10 rounded-full blur-md animate-pulse delay-500"
				></div>
			</div>

			<!-- Main content container -->
			<div
				class="relative z-10 p-8 rounded-2xl backdrop-blur-sm bg-black/20 border border-orange-500/20 shadow-2xl"
			>
				<!-- Animated title with enhanced horror effects -->
				<h1
					class="text-8xl md:text-9xl lg:text-10xl font-bold mb-8 font-october-crow text-orange-400 tracking-wide relative overflow-hidden whitespace-nowrap"
				>
					<span class="relative inline-block">
						<span
							class="relative z-10 animate-pulse hover:scale-110 transition-transform duration-300"
							>B</span
						>
						<span class="absolute inset-0 text-orange-400 animate-pulse delay-50 opacity-60 blur-sm"
							>B</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-100 opacity-40 blur-md"
							>B</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-150 opacity-20 blur-lg"
							>B</span
						>
					</span>
					<span class="relative inline-block">
						<span
							class="relative z-10 animate-pulse delay-100 hover:scale-110 transition-transform duration-300"
							>O</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-150 opacity-60 blur-sm"
							>O</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-200 opacity-40 blur-md"
							>O</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-250 opacity-20 blur-lg"
							>O</span
						>
					</span>
					<span class="relative inline-block">
						<span
							class="relative z-10 animate-pulse delay-200 hover:scale-110 transition-transform duration-300"
							>L</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-250 opacity-60 blur-sm"
							>L</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-300 opacity-40 blur-md"
							>L</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-350 opacity-20 blur-lg"
							>L</span
						>
					</span>
					<span class="relative inline-block">
						<span
							class="relative z-10 animate-pulse delay-300 hover:scale-110 transition-transform duration-300"
							>T</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-350 opacity-60 blur-sm"
							>T</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-400 opacity-40 blur-md"
							>T</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-450 opacity-20 blur-lg"
							>T</span
						>
					</span>
					<span class="relative inline-block">
						<span
							class="relative z-10 animate-pulse delay-400 hover:scale-110 transition-transform duration-300"
							>A</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-450 opacity-60 blur-sm"
							>A</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-500 opacity-40 blur-md"
							>A</span
						>
						<span
							class="absolute inset-0 text-orange-400 animate-pulse delay-550 opacity-20 blur-lg"
							>A</span
						>
					</span>

					<!-- Animated underline -->
				</h1>

				<!-- Enhanced description with better typography -->
				<div class="mb-12 relative">
					<p
						class="text-xl mb-4 font-october-crow leading-relaxed text-white max-w-md text-shadow-strong relative z-10"
					>
						Welcome to the
						<span class="text-orange-400 font-bold animate-pulse">haunted realm</span>
						of Bolta.
					</p>
					<p
						class="text-lg font-october-crow leading-relaxed text-gray-300 max-w-md text-shadow-md"
					>
						Explore, collect, and conquer in this
						<span class="text-purple-400 font-semibold">mystical world</span>
						where darkness awaits.
					</p>

					<!-- Floating particles -->
					<div class="absolute top-0 right-0 text-orange-400/30 text-xs animate-bounce delay-300">
						✦
					</div>
					<div class="absolute bottom-2 left-4 text-purple-400/30 text-xs animate-bounce delay-700">
						✦
					</div>
					<div class="absolute top-1/2 right-8 text-red-400/30 text-xs animate-bounce delay-1000">
						✦
					</div>
				</div>
				<!-- Modern sleek button with refined effects -->
				{#if !address}
					<button
						onclick={handleConnect}
						class="cursor-pointer pointer-events-auto relative group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-bold font-october-crow py-4 px-8 rounded-2xl shadow-[0_0_20px_rgba(255,140,0,0.4),0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_40px_rgba(255,140,0,0.6),0_12px_30px_rgba(0,0,0,0.4)] transform hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0 transition-all duration-300 text-base tracking-wide overflow-hidden border border-orange-400/30 hover:border-orange-300/80"
					>
						<!-- Subtle animated shine effect -->
						<span
							class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
						></span>

						<!-- Inner glow ring -->
						<span
							class="absolute inset-0 rounded-2xl ring-1 ring-orange-300/0 group-hover:ring-orange-300/50 transition-all duration-300"
						></span>

						<span class="relative z-10 flex items-center gap-3">
							<span class="font-semibold drop-shadow-sm">Connect Wallet</span>
							<svg
								class="w-5 h-5 transform group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300 drop-shadow-sm"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M17 8l4 4m0 0l-4 4m4-4H3"
								/>
							</svg>
						</span>
					</button>
				{:else}
					<button
						onclick={handlePlay}
						class="cursor-pointer pointer-events-auto relative group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-400 hover:to-teal-500 text-white font-bold font-october-crow py-4 px-8 rounded-2xl shadow-[0_0_20px_rgba(0,255,140,0.4),0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_40px_rgba(0,255,140,0.6),0_12px_30px_rgba(0,0,0,0.4)] transform hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0 transition-all duration-300 text-base tracking-wide overflow-hidden border border-green-400/30 hover:border-green-300/80"
					>
						<!-- Subtle animated shine effect -->
						<span
							class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
						></span>

						<!-- Inner glow ring -->
						<span
							class="absolute inset-0 rounded-2xl ring-1 ring-green-300/0 group-hover:ring-green-300/50 transition-all duration-300"
						></span>

						<span class="relative z-10 flex items-center gap-3">
							<span class="font-semibold drop-shadow-sm">Play</span>
							<svg
								class="w-5 h-5 transform group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300 drop-shadow-sm"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M5 13l4 4L19 7"
								/>
							</svg>
						</span>
					</button>
				{/if}

				<!-- Enhanced footer with mystical effects -->
				<div class="mt-10 relative">
					<p
						class="text-sm font-october-crow text-orange-300/80 tracking-widest uppercase text-shadow-md relative z-10"
					>
						⚡ Powered by Blockchain ⚡
					</p>
					<div
						class="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent animate-pulse"
					></div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	@font-face {
		font-family: 'October Crow';
		src: url('/October Crow.ttf') format('truetype');
	}

	.font-october-crow {
		font-family: 'October Crow', serif;
	}

	/* Blur layer styling */
	.blur-sm {
		filter: blur(2px);
		opacity: 0.6;
	}

	.blur-md {
		filter: blur(4px);
		opacity: 0.4;
	}

	.blur-lg {
		filter: blur(8px);
		opacity: 0.2;
	}

	/* Text shadows for better readability */
	.text-shadow-strong {
		text-shadow:
			3px 3px 10px rgba(0, 0, 0, 0.9),
			0 0 25px rgba(0, 0, 0, 0.8),
			0 0 50px rgba(0, 0, 0, 0.5);
	}

	.text-shadow-md {
		text-shadow:
			2px 2px 6px rgba(0, 0, 0, 0.8),
			0 0 15px rgba(0, 0, 0, 0.6);
	}

	/* Custom animations */
	@keyframes titleFlicker {
		0%,
		100% {
			opacity: 1;
			transform: scale(1);
		}
		50% {
			opacity: 0.8;
			transform: scale(1.02);
		}
	}

	@keyframes float {
		0%,
		100% {
			transform: translateY(0px);
		}
		50% {
			transform: translateY(-10px);
		}
	}

	@keyframes glowPulse {
		0%,
		100% {
			box-shadow: 0 0 20px rgba(255, 140, 0, 0.4);
		}
		50% {
			box-shadow: 0 0 40px rgba(255, 140, 0, 0.8);
		}
	}

	/* Enhanced button styling */
	button {
		position: relative;
		backdrop-filter: blur(10px);
		background: linear-gradient(135deg, rgba(255, 140, 0, 0.9), rgba(220, 38, 38, 0.9));
		box-shadow:
			0 0 20px rgba(255, 140, 0, 0.3),
			0 8px 20px rgba(0, 0, 0, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
	}

	button:hover {
		background: linear-gradient(135deg, rgba(255, 140, 0, 1), rgba(220, 38, 38, 1));
		box-shadow:
			0 0 40px rgba(255, 140, 0, 0.5),
			0 12px 30px rgba(0, 0, 0, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
		transform: translateY(-2px) scale(1.02);
	}

	button:active {
		transform: translateY(0) scale(0.98);
		box-shadow:
			0 0 20px rgba(255, 140, 0, 0.4),
			0 4px 15px rgba(0, 0, 0, 0.3);
	}

	/* Subtle inner highlight */
	button::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 50%;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
		border-radius: inherit;
		pointer-events: none;
	}

	/* Improved backdrop blur for modern browsers */
	@supports (backdrop-filter: blur(10px)) {
		.backdrop-blur-sm {
			backdrop-filter: blur(10px) saturate(180%);
		}
	}
</style>

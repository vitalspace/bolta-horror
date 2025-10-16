<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { RigidBody, Collider } from '@threlte/rapier';
	import { useDraco, useGltf, MeshLineMaterial, FakeGlowMaterial, Outlines } from '@threlte/extras';
	import { playerPosition, playerHealth } from '$lib/stores/stores';
	import type { RigidBody as RapierRigidBody } from '@dimforge/rapier3d-compat';
	import type { Group } from 'three';
	import { Vector3 } from 'three';

	let { position = [10, 1, 10] as [number, number, number] } = $props();

	let rigidBody: RapierRigidBody | undefined = $state<RapierRigidBody>();
	let witchGroup: Group | undefined = $state<Group>();
	let lastAttackTime = $state(0);
	const attackCooldown = 1000; // 1 second between attacks
	const detectionRange = 8; // Distance to start following
	const attackRange = 2; // Distance to attack
	const moveSpeed = 3;

	// Floating animation variables (like in HeroScene.svelte)
	let witchY = $state(3);

	const gltf = useGltf('/bruja-transformed.glb', { dracoLoader: useDraco() });

	useTask((delta) => {
		if (!rigidBody) return;

		const currentTime = Date.now();
		const witchPos = rigidBody.translation();
		const playerPos = $playerPosition;

		// Update floating animation (like in HeroScene.svelte)
		const time = Date.now() * 0.001;
		witchY = 3 + Math.sin(time) * 0.3;

		// Calculate distance to player
		const distance = Math.sqrt(
			(playerPos[0] - witchPos.x) ** 2 +
				(playerPos[1] - witchPos.y) ** 2 +
				(playerPos[2] - witchPos.z) ** 2
		);

		// Follow player if within detection range
		if (distance <= detectionRange && distance > attackRange) {
			const direction = new Vector3(
				playerPos[0] - witchPos.x,
				0, // Keep on ground level
				playerPos[2] - witchPos.z
			).normalize();

			// Rotate witch to face player
			const angle = Math.atan2(direction.x, direction.z);
			if (witchGroup) {
				witchGroup.rotation.y = angle;
			}

			rigidBody.setLinvel(
				{
					x: direction.x * moveSpeed,
					y: rigidBody.linvel().y, // Keep gravity
					z: direction.z * moveSpeed
				},
				true
			);
		} else if (distance <= attackRange) {
			// Rotate witch to face player even when attacking
			const direction = new Vector3(
				playerPos[0] - witchPos.x,
				0,
				playerPos[2] - witchPos.z
			).normalize();
			const angle = Math.atan2(direction.x, direction.z);
			if (witchGroup) {
				witchGroup.rotation.y = angle;
			}
			// Stop moving when in attack range
			rigidBody.setLinvel({ x: 0, y: rigidBody.linvel().y, z: 0 }, true);

			// Attack if cooldown is ready
			if (currentTime - lastAttackTime >= attackCooldown) {
				playerHealth.update((health) => Math.max(0, health - 10));
				lastAttackTime = currentTime;
			}
		} else {
			// Stop moving if player is too far
			rigidBody.setLinvel({ x: 0, y: rigidBody.linvel().y, z: 0 }, true);
		}

		// Apply floating effect to the visual group
		if (witchGroup) {
			witchGroup.position.y = witchY;
		}
	});
</script>

<T.Group {position}>
	<RigidBody bind:rigidBody type="dynamic" enabledRotations={[false, false, false]} lockRotations>
		<Collider shape="capsule" args={[0.5, 0.5]}>
			{#await gltf then gltf}
				<T.Group position={[0, 3, 0]} bind:ref={witchGroup}>
					<T.Group
						position={[-0.98, -1.94, -0.34]}
						rotation={[0, 0.86, 0.21]}
						scale={[0.15, 1.5, 0.15]}
					>
						<T.Mesh
							geometry={gltf.nodes.baston_1.geometry}
							material={gltf.materials['Material.063']}
						>
							<Outlines color="white" />
							<Outlines color="hotpink" thickness={0.05} />
							<Outlines color="yellow" thickness={0.1} />
						</T.Mesh>
						<T.Mesh
							geometry={gltf.nodes.baston_2.geometry}
							material={gltf.materials['Material.064']}
						/>
					</T.Group>
					<T.Group position={[0, -2.55, 0]} rotation={[0, -0.66, 0]} scale={0.47}>
						<T.Mesh
							geometry={gltf.nodes.bruja_1.geometry}
							material={gltf.materials['Material.061']}
						>
							<Outlines color="white" />
							<Outlines color="hotpink" thickness={0.05} />
							<Outlines color="yellow" thickness={0.1} />
						</T.Mesh>
						<T.Mesh
							geometry={gltf.nodes.bruja_2.geometry}
							material={gltf.materials['Material.062']}
						/>
					</T.Group>
				</T.Group>
			{/await}
		</Collider>
	</RigidBody>
</T.Group>

<script lang="ts">
	import { T } from '@threlte/core';
	import { AutoColliders, RigidBody } from '@threlte/rapier';
	import type { RigidBody as RapierRigidBody } from '@dimforge/rapier3d-compat';
	import { attachedObjects, keysPressed, playerPosition, depositedObjects } from '$lib/stores/stores';

	let { position, rotation, rigidBody: rigidBodyProp = $bindable() } = $props();

	let rigidBody: RapierRigidBody | undefined = $state<RapierRigidBody>();

	$effect(() => {
		rigidBodyProp = rigidBody;
	});

	// Check if this object is attached or deposited
	let isAttached = $derived($attachedObjects.includes(rigidBody!));
	let isDeposited = $derived($depositedObjects.includes(rigidBody!));

	// Handle pickup/drop logic
	$effect(() => {
		if (rigidBody && $keysPressed.e && !isAttached && !isDeposited && $attachedObjects.length === 0) {
			// Check distance to player
			const playerPos = $playerPosition;
			const objectPos = rigidBody.translation();
			const distance = Math.sqrt(
				(playerPos[0] - objectPos.x) ** 2 +
				(playerPos[1] - objectPos.y) ** 2 +
				(playerPos[2] - objectPos.z) ** 2
			);

			// Only pick up if within 3 units and no objects are currently attached and not deposited
			if (distance < 3) {
				attachedObjects.update(objects => {
					// Only add if not already in the array
					if (!objects.includes(rigidBody!)) {
						return [...objects, rigidBody!];
					}
					return objects;
				});
			}
		} else if (!$keysPressed.e && isAttached) {
			// Drop object when 'e' is released
			attachedObjects.update(objects => objects.filter(obj => obj !== rigidBody));
			if (rigidBody) {
				rigidBody.setEnabled(true);
				rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true);
				rigidBody.setAngvel({ x: 0, y: 0, z: 0 }, true);
			}
		}
	});
</script>

<T.Group {position} {rotation}>
	<RigidBody bind:rigidBody type="dynamic" enabled={!isAttached && !isDeposited}>
		<AutoColliders>
			<T.Mesh>
				<T.BoxGeometry args={[1, 1, 1]} />
				<T.MeshStandardMaterial color="red" />
			</T.Mesh>
		</AutoColliders>
	</RigidBody>
</T.Group>

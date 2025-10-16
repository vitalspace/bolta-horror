<script lang="ts">
	import { T, useTask, useThrelte } from '@threlte/core';
	import { RigidBody, Collider } from '@threlte/rapier';
	import { Controls } from './controls';
	import { onMount } from 'svelte';
	import type { Mesh, Group } from 'three';
	import { Vector2, Vector3 } from 'three';
	import type { RigidBody as RapierRigidBody } from '@dimforge/rapier3d-compat';
	import { attachedObjects, keysPressed as globalKeysPressed, playerPosition, depositedObjects, basePosition, gameWon, playerHealth, playerIsDead } from '$lib/stores/stores';

	// No longer need objectRigidBody prop since we use the store

	let mainGroupRef: Group | undefined = $state<Group>();
	let rigidBody: RapierRigidBody | undefined = $state<RapierRigidBody>();
	let mesh: Mesh | undefined = $state<Mesh>();
	let objectRef: Group | undefined = $state<Group>();
	let controls: Controls | undefined = $state<Controls>();
	let mouseDelta = { x: 0, y: 0 };
	let _position: [number, number, number] = $state([2, 20, 0]);

	const { camera } = useThrelte();

	const handleMouseMove = (event: MouseEvent) => {
		if (document.pointerLockElement) {
			mouseDelta.x += event.movementX;
			mouseDelta.y += event.movementY;
		}
	};

	const handleCanvasClick = () => {
		const canvas = document.querySelector('canvas');
		if (canvas && document.pointerLockElement !== canvas) {
			canvas.requestPointerLock();
		}
	};

	onMount(() => {
		document.addEventListener('mousemove', handleMouseMove);

		const canvas = document.querySelector('canvas');
		if (canvas) {
			canvas.addEventListener('click', handleCanvasClick);
		}

		return () => {
			document.removeEventListener('mousemove', handleMouseMove);
			if (canvas) {
				canvas.removeEventListener('click', handleCanvasClick);
			}
		};
	});
	let cameraAxis: Group | undefined = $state<Group>();
	let cameraTrack: Group | undefined = $state<Group>();

	$effect(() => {
		if (mesh && mainGroupRef && rigidBody && cameraAxis && cameraTrack && objectRef && !controls) {
			controls = new Controls({
				player: mainGroupRef,
				camera: camera.current,
				cameraAxis: cameraAxis,
				cameraTrack: cameraTrack,
				body: mainGroupRef,
				objectRef: objectRef
			});

			// Set initial camera positions
			if (cameraAxis && cameraTrack) {
				cameraAxis.position.set(0, 1, 0);
				cameraTrack.position.set(0, 1, 4);
			}
		}

		// Check win condition
		if ($depositedObjects.length >= 3) {
			gameWon.set(true);
		}

		// Check death condition
		if ($playerHealth <= 0 && !$playerIsDead) {
			playerIsDead.set(true);
			// Respawn after 2 seconds
			setTimeout(() => {
				playerHealth.set(100);
				playerIsDead.set(false);
				// Reset position to spawn
				if (rigidBody) {
					rigidBody.setTranslation({ x: 2, y: 20, z: 0 }, true);
					rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true);
				}
			}, 2000);
		}
	});

	useTask(() => {
		if (!rigidBody || !controls || !camera.current) return;

		const pos = rigidBody.translation();
		_position = [pos.x, pos.y, pos.z];
		playerPosition.set([pos.x, pos.y, pos.z]);

		// Update player rotation to face camera direction
		const cameraDirection = camera.current.getWorldDirection(new Vector3());
		const thetaCamera = Math.atan2(cameraDirection.x, cameraDirection.z);
		if (objectRef) {
			objectRef.rotation.y = thetaCamera;
		}

		// Handle movement
		const cameraDirection2 = camera.current.getWorldDirection(new Vector3());
		const thetaCamera2 = Math.atan2(cameraDirection2.x, cameraDirection2.z);

		let currentVelocity = 0;

		if (keysPressed.w && keysPressed.shift) {
			currentVelocity = 8; // Run speed
		} else if (keysPressed.w) {
			currentVelocity = 4; // Walk speed
		} else if (keysPressed.s) {
			currentVelocity = -4; // Backward
		}

		if (currentVelocity !== 0) {
			const x = Math.sin(thetaCamera2) * currentVelocity;
			const z = Math.cos(thetaCamera2) * currentVelocity;
			const currentVel = rigidBody.linvel();
			rigidBody.setLinvel({ x, y: currentVel.y, z }, true);
		} else {
			// Stop movement when no keys pressed
			const currentVel = rigidBody.linvel();
			rigidBody.setLinvel({ x: 0, y: currentVel.y, z: 0 }, true);
		}

		// Handle strafing
		if (keysPressed.a || keysPressed.d) {
			const strafeVelocity = keysPressed.shift ? 8 : 4;
			const strafeDirection = keysPressed.d ? -Math.PI / 2 : Math.PI / 2; // Fixed: d should go right, a should go left
			const x = Math.sin(thetaCamera2 + strafeDirection) * strafeVelocity;
			const z = Math.cos(thetaCamera2 + strafeDirection) * strafeVelocity;
			const currentVel = rigidBody.linvel();
			rigidBody.setLinvel({ x, y: currentVel.y, z }, true);
		}

		// Reset jump when grounded
		const currentVel = rigidBody.linvel();
		if (Math.abs(currentVel.y) < 0.1) {
			isGrounded = true;
			canJump = true;
		} else {
			isGrounded = false;
		}

		controls.update(mouseDelta.x, mouseDelta.y);
		mouseDelta.x = 0;
		mouseDelta.y = 0;

		// Handle object positioning for attached objects
		if (rigidBody) {
			const playerPos = rigidBody.translation();

			// Position all attached objects relative to player
			$attachedObjects.forEach((attachedObject, index) => {
				const offset = new Vector3(0, 1, 1 + index * 0.5); // Stack objects in front
				const cameraDirection = camera.current.getWorldDirection(new Vector3());
				const forward = new Vector3(cameraDirection.x, 0, cameraDirection.z).normalize();
				const up = new Vector3(0, 1, 0);

				const newPos = {
					x: playerPos.x + forward.x * offset.z + up.x * offset.y,
					y: playerPos.y + forward.y * offset.z + up.y * offset.y,
					z: playerPos.z + forward.z * offset.z + up.z * offset.y
				};
				attachedObject.setTranslation(newPos, true);
			});

			// Handle depositing objects at base
			if (keysPressed.e && $attachedObjects.length > 0) {
				const basePos = $basePosition;
				const distanceToBase = Math.sqrt(
					(playerPos.x - basePos[0]) ** 2 +
					(playerPos.y - basePos[1]) ** 2 +
					(playerPos.z - basePos[2]) ** 2
				);

				// Deposit if within 3 units of base
				if (distanceToBase < 3) {
					// Move all attached objects to deposited list
					depositedObjects.update(deposited => [...deposited, ...$attachedObjects]);
					attachedObjects.set([]);

					// Check for win condition
					// We'll check this after the update
				}
			}
		}
	});

	let keysPressed = $state({
		w: false,
		a: false,
		s: false,
		d: false,
		shift: false,
		space: false,
		e: false
	});

	let canJump = $state(true);
	let isGrounded = $state(true);

	const handleKeyDown = (event: KeyboardEvent) => {
		switch (event.key.toLowerCase()) {
			case 'w':
				keysPressed.w = true;
				globalKeysPressed.update(k => ({ ...k, w: true }));
				break;
			case 'a':
				keysPressed.a = true;
				globalKeysPressed.update(k => ({ ...k, a: true }));
				break;
			case 's':
				keysPressed.s = true;
				globalKeysPressed.update(k => ({ ...k, s: true }));
				break;
			case 'd':
				keysPressed.d = true;
				globalKeysPressed.update(k => ({ ...k, d: true }));
				break;
			case 'shift':
				keysPressed.shift = true;
				globalKeysPressed.update(k => ({ ...k, shift: true }));
				break;
			case ' ':
				keysPressed.space = true;
				globalKeysPressed.update(k => ({ ...k, space: true }));
				if (canJump && isGrounded) {
					canJump = false;
					rigidBody?.applyImpulse({ x: 0, y: 8, z: 0 }, true);
				}
				break;
			case 'e':
				keysPressed.e = true;
				globalKeysPressed.update(k => ({ ...k, e: true }));
				break;
		}
	};

	const handleKeyUp = (event: KeyboardEvent) => {
		switch (event.key.toLowerCase()) {
			case 'w':
				keysPressed.w = false;
				globalKeysPressed.update(k => ({ ...k, w: false }));
				break;
			case 'a':
				keysPressed.a = false;
				globalKeysPressed.update(k => ({ ...k, a: false }));
				break;
			case 's':
				keysPressed.s = false;
				globalKeysPressed.update(k => ({ ...k, s: false }));
				break;
			case 'd':
				keysPressed.d = false;
				globalKeysPressed.update(k => ({ ...k, d: false }));
				break;
			case 'shift':
				keysPressed.shift = false;
				globalKeysPressed.update(k => ({ ...k, shift: false }));
				break;
			case ' ':
				keysPressed.space = false;
				globalKeysPressed.update(k => ({ ...k, space: false }));
				break;
			case 'e':
				keysPressed.e = false;
				globalKeysPressed.update(k => ({ ...k, e: false }));
				break;
		}
	};

	onMount(() => {
		document.addEventListener('keydown', handleKeyDown);
		document.addEventListener('keyup', handleKeyUp);
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
			document.removeEventListener('keyup', handleKeyUp);
		};
	});
</script>

<T.Group name="Player" position={_position} bind:ref={mainGroupRef}>
	<RigidBody bind:rigidBody enabledRotations={[false, false, false]} lockRotations enabled={!$playerIsDead}>
		<Collider shape="capsule" args={[0.5, 0.5]}>
			<T.Group name="Armature" position={[0, 0.1, 0]} bind:ref={objectRef}>
				<T.Group name="cameraAxis" bind:ref={cameraAxis}>
					<T.Group name="cameraTrack" bind:ref={cameraTrack}>
						<T.Mesh>
							<!-- Camera placeholder -->
						</T.Mesh>
					</T.Group>
				</T.Group>

				<T.Mesh bind:ref={mesh}>
					<T.CapsuleGeometry />
					<T.MeshStandardMaterial color="blue" />
				</T.Mesh>
			</T.Group>
		</Collider>
	</RigidBody>
</T.Group>

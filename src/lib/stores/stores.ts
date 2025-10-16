import { writable } from 'svelte/store';
import type { RigidBody as RapierRigidBody } from '@dimforge/rapier3d-compat';

export const hiddeHero = writable(false);
export const attachedObjects = writable<RapierRigidBody[]>([]);
export const depositedObjects = writable<RapierRigidBody[]>([]);
export const gameWon = writable(false);
export const basePosition = writable<[number, number, number]>([17.25, 0.74, 16.92]);
export const keysPressed = writable({
	w: false,
	a: false,
	s: false,
	d: false,
	shift: false,
	space: false,
	e: false
});

export const playerPosition = writable<[number, number, number]>([2, 20, 0]);
export const playerHealth = writable(100);
export const playerIsDead = writable(false);

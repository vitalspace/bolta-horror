<script lang="ts">
	import { T } from '@threlte/core';
</script>

<T.Mesh position={[-15.9, 10.8, 5.2]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'red'} intensity={100} />
</T.Mesh>

<T.Mesh position={[8.5, 20.5, -5.5]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'blue'} intensity={100} />
</T.Mesh>

<T.Mesh position={[0, 12, 10.1]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'yelolow'} intensity={100} />
</T.Mesh>

<T.Mesh position={[7.7, 4, 7]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'yellow'} intensity={10} />
	<T.PointLight color={'purple'} position={[0, 0, 2]} intensity={50} />
	<T.PointLight color={'orange'} position={[-2, 0, 2]} intensity={20} />
</T.Mesh>

<T.Mesh position={[-9, 3.3, 7.5]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'orange'} intensity={10} />
</T.Mesh>

<T.Mesh position={[10, 6.9, -17.2]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'cyan'} intensity={10} />
</T.Mesh>

<T.Mesh position={[ -9.3, 6.8, -17.2 ]} scale={1} material.visible={false}>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.PointLight color={'yellow'} intensity={100} />
</T.Mesh>

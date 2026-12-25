# Three.js and TypeScript

The GLB export loads straight into Three.js, with textures, hands and all 17 clips. Tested with three 0.188.0 and TypeScript.

## What you need

Copy `weapon.glb` and `arms.glb` from the export into your `public` folder, then:

```sh
npm i three
npm i -D @types/three
```

## Loader

Save this as `forge.ts`:

```ts
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export interface ForgeWeapon {
  root: THREE.Group
  clips: string[]
  play(name: string, fade?: number): void
  update(delta: number): void
}

const LOOPS = ['Idle', 'Walk', 'Sprint']

// Weapon and arms share the origin and always play the clip of the same name.
export async function loadForgeWeapon(folder: string): Promise<ForgeWeapon> {
  const loader = new GLTFLoader()
  const files = await Promise.all(['weapon.glb', 'arms.glb'].map(f => loader.loadAsync(`${folder}/${f}`)))
  const root = new THREE.Group()
  const parts = files.map(gltf => {
    root.add(gltf.scene)
    // Skinned arms would otherwise be culled by their rest pose bounds.
    gltf.scene.traverse(o => { o.frustumCulled = false })
    const mixer = new THREE.AnimationMixer(gltf.scene)
    const actions = new Map(gltf.animations.map(c => [c.name.split('|').pop()!, mixer.clipAction(c)]))
    return { mixer, actions, current: undefined as THREE.AnimationAction | undefined }
  })
  return {
    root,
    clips: [...parts[0].actions.keys()],
    play(name, fade = 0.15) {
      for (const p of parts) {
        const next = p.actions.get(name)
        if (!next) continue
        next.reset()
        next.setLoop(LOOPS.includes(name) ? THREE.LoopRepeat : THREE.LoopOnce, Infinity)
        next.clampWhenFinished = true
        if (p.current && p.current !== next) next.crossFadeFrom(p.current, fade, false)
        next.play()
        p.current = next
      }
    },
    update(delta) { for (const p of parts) p.mixer.update(delta) }
  }
}
```

## Use it

```ts
const weapon = await loadForgeWeapon('/assault_rifle')
scene.add(weapon.root)
weapon.play('Idle')

const clock = new THREE.Clock()
renderer.setAnimationLoop(() => {
  weapon.update(clock.getDelta())
  renderer.render(scene, camera)
})
```

The weapon sits at the origin and points to -Z. For a first person view put the camera close behind it, for example at `(-0.09, 0.16, 0.34)` looking along -Z, and adjust to your weapon.

::: info What is not included
This loads the models and plays the clips. Shooting, recoil, sway, sounds and removing attachments are ready made for [Unity](/engines/unity) only. In Three.js you write them yourself or let an AI agent do it, using the sockets and sound events in [weapon_contract.json](/reference/export).
:::

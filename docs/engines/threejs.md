# Three.js and TypeScript

The kit includes a ready first person controller for the browser in `engines/three`. It reads one Wizard export and plays it, with the same feel and keys as the [Unity controller](/engines/unity). Tested with three 0.188 and TypeScript.

![The demo running an exported rifle](/media/threejs.jpg)

*Example model for demonstration: "AR-15" by [IVA (@dxmhl)](https://sketchfab.com/3d-models/ar-15-8f566f036a87474b804c493397d0e3f3), CC BY 4.0, cut and rigged with FPS Forge Kit.*

## Run your weapon

You need [Node.js](https://nodejs.org) 22 or newer. In the unzipped kit:

```sh
cd engines/three
npm install
npm run weapon -- "C:/path/to/your/export-folder"
npm run dev
```

Open the printed address and click to play.

## What works

- Walk, sprint, crouch, jump, lean and mouse look
- Automatic and single fire, recoil that moves the next shot, brass casings, muzzle flash and bullet holes
- Aiming through the sight, sway, bob and pulling back at walls
- Tactical and empty reload, inspect, bolt pull, malfunction and holster
- Optic, muzzle device and foregrip come off and on
- Sound events at the exact frame of each action

## Keys

| Key | Action | Key | Action |
|---|---|---|---|
| WASD, Shift | walk, sprint | R | reload |
| C, Space | crouch, jump | X | automatic or single |
| Q, E | lean | T, V, B | inspect, bolt, jam |
| Wheel | walking speed | H | holster |
| Mouse left, right | fire, aim | 1, 2, 3 | optic, muzzle, grip |

## Use it in your game

Copy `engines/three/src/forge` into your project and put the export folder into `public`.

```ts
import { ForgeFPS } from './forge'

const fps = await ForgeFPS.create({
  folder: '/weapon',
  scene, camera,
  element: renderer.domElement,
  settings: { roundsPerMinute: 800, magazine: 30 },
  colliders: [],          // THREE.Box3 the player cannot walk through
  targets: [levelMesh],   // meshes that stop bullets
})
fps.onShot = (hit, ray) => {}   // your damage and effects, ray is the path of the bullet

// every frame, before rendering
fps.update(delta)
```

## Add sounds

No sound files are included. Put yours into `public/sounds` and name them in the settings:

```ts
settings: { sounds: { fire: '/sounds/fire.wav', mag_out: '/sounds/mag_out.wav' } }
```

Slots: `fire`, `equip`, `holster`, `mag_out`, `mag_in`, `mag_tap`, `bolt_pull`, `bolt_release`, `muzzle_twist`, `muzzle_on`, `muzzle_off`, `optic_on`, `optic_off`, `grip_on`, `grip_off`. `fps.onSound` reports each event even without a file.

## For AI agents

`engines/three/README.md` tells an agent which file owns which behaviour, so you can ask for changes in plain words.

::: info Limits
One weapon at a time and box collision only. Magazine reserve, damage and enemies are yours to add. The scripts are MIT licensed.
:::

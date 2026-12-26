# Three.js and TypeScript

The kit includes a ready first person controller for the browser in `engines/three`. It reads one Wizard export and plays it, with the same feel and keys as the [Unity controller](/engines/unity). Tested with three 0.188 and TypeScript.

![The playable demo with an exported rifle](/media/threejs.jpg)

*Example models for demonstration, CC BY 4.0, cut and rigged with FPS Forge Kit. [Credits](/credits)*

[Try the Three.js demo in your browser](https://bertsoftware.itch.io/fps-forge-kit-demo). Press <kbd>F</kbd> to change the weapon and <kbd>P</kbd> to watch the showcase.

<Clip name="game_grip" caption="Key 3: foregrip off and on" />
<Clip name="game_jam" caption="Key N on the pistol: a stuck case" />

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
| N | second malfunction, a stuck case on a pistol | | |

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

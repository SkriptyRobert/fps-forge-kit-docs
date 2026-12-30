# Three.js and TypeScript

The kit includes a ready first person controller for the browser in `engines/three`. It reads one Wizard export and plays it, with the same feel and keys as the [Unity controller](/engines/unity). Tested with three 0.188 and TypeScript.

![The playable demo with an exported rifle](/media/threejs.jpg)

*Example models for demonstration, CC BY 4.0, cut and rigged with FPS Forge Kit. [Credits](/credits)*

[Try the Three.js demo in your browser](https://bertsoftware.itch.io/fps-forge-kit-demo). Press <kbd>F</kbd> to change the weapon, <kbd>Tab</kbd> to pick weapons, optics, suppressors and grips, <kbd>L</kbd> to change the handling style and <kbd>P</kbd> to watch the showcase.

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
- Knife, grenade, bandage and injection, pump and turning bolt
- Several optics, muzzle devices and grips to swap in the game
- Scopes that enlarge only the picture in their glass
- Sound events at the exact frame of each action

## Keys

| Key | Action | Key | Action |
|---|---|---|---|
| WASD, Shift | walk, sprint | R | reload |
| C, Space | crouch, jump | X | automatic or single |
| Q, E | lean | T, V, B | inspect, bolt, jam |
| Wheel | walking speed | H | holster |
| Mouse left, right | fire, aim | 1, 2, 3 | optic, muzzle, grip |
| N | second malfunction, a stuck case on a pistol | G | grenade: hold and let go, a short tap tosses it |
| 4 | knife: left cuts, right thrusts, T is a trick | F | quick stab |
| J, K | bandage, injection | | |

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

## Knife and grenade

Press <kbd>4</kbd> to draw the knife and again to put it away. Hold <kbd>G</kbd> and let go to throw a grenade.

The controller plays the hands. What the blade and the blast do is up to your game:

```ts
fps.onThrow = (position, velocity, toss) => {
  const grenade = fps.carry.copy('frag')   // the model from your export
  // add it to the scene, move it, and blow it up when the fuse is over
}
fps.onSound = name => { if (name === 'knife_hit') { /* the blade lands now */ } }
```

Without `onThrow` the grenade flies off and disappears without a blast. In the [demo range](https://bertsoftware.itch.io/fps-forge-kit-demo) it bounces, explodes and knocks the targets over.

## Change the handling style

```ts
fps.setHandling('HEAVY')                    // springs and tempo, at once
await fps.restyle('/weapon/styles/HEAVY')   // clips exported in that style
```

The second line needs a small extra export with bones only, about 1 MB. [Command line](/reference/cli#another-handling-style) makes it. The change waits until the hands are free, so you can call it in the middle of a reload.

## Close camera and scopes

```ts
settings: { handsFov: 49, eyeRelief: 0.19 }  // hands and sights close to the eye
fps.view.picture(renderer, scene)            // every frame before rendering: the picture in a scope
```

## Several optics, muzzles and grips

```ts
fps.attachments.offer('optic', [
  { name: 'RED DOT', object: dot },
  { name: 'SCOPE 4X', object: scope, zoom: 4, reticle: 'cross' },
])
fps.choose('optic', 1)
```

The keys 1, 2 and 3 then go through what you offered. The README in `engines/three` says where the meshes belong.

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

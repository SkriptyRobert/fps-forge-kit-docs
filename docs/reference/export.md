# Export files

| File | Content |
|---|---|
| `weapon.fbx`, `weapon.glb` | Weapon with its parts and clips |
| `arms.fbx`, `arms.glb` | Arms with the same clips |
| `weapon_contract.json` | Sockets, parts, pivots and sound events |
| `motion.json` | Clip lengths and hand positions for the import check |

Use FBX in Unity and GLB in Three.js and Godot.

## Good to know

- Units are metres, scale is 1. Forward is +Y and up is +Z in the JSON files.
- Clips are baked at 30 fps with no constraints, so any engine can play them.
- With a separated foregrip every clip also has a `_Bare` version for the hold without it.
- The arms have 36 deform bones, the same for every hand model.

## Sockets

`socket_hand_r`, `socket_hand_l`, `socket_muzzle`, `socket_eject` and `socket_optic` mark the points you placed in Blender. Use them for muzzle flash, shells and sights.

## Sound events

```json
"audio_events": [
  { "name": "mag_out", "clip": "Reload_Tactical", "frame": 20, "time_s": 0.633 },
  { "name": "mag_in",  "clip": "Reload_Tactical", "frame": 53, "time_s": 1.733 }
]
```

`frame` counts from 1. `time_s` is seconds from the start of the clip. Events of a part are there only when you separated it, for example `grip_off` and `grip_on` for the foregrip.

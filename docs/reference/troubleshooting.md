# Troubleshooting

## In Blender

| What you see | What to do |
|---|---|
| The weapon is huge, tiny or sideways | Card 1: check Forward and Up. Card 2: pick the weapon type |
| The barrel points backwards | Card 1: **Flip the barrel** |
| An arm is fully stretched | Move the hand marker closer or make the weapon smaller |
| There is no part of the weapon in the box | Move the box over the part |
| Two boxes overlap | Move or shrink one of them |
| The cut is not clean | Try another [method](/guide/parts#cut-methods) |
| The model has a rig or animations | Turn on **Static copy without original rig** |
| Something changed since the build | Build again and look at the new preview |
| The old panel still shows after an update | Restart Blender |

## In Unity

| What you see | What to do |
|---|---|
| Hands stand still, weapon moves | Import the export folder again |
| A hand leaves the weapon | Weapon and arms must play the same clip. Turn animation compression off |
| Glossy or white hands | Use the importer instead of dragging the FBX in |
| The sight is off centre | Adjust **Sight Height** on ForgeContractLoader |
| No sounds | Fill the sound slots. Exports without `audio_events` must be exported again |
| A part cannot be removed | Separate it on card 3 and export again |

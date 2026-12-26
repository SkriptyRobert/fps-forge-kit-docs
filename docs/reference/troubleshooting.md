# Troubleshooting

## In Blender

| What you see | What to do |
|---|---|
| The weapon is huge, tiny or sideways | Card 1: check Forward and Up. Card 2: pick the weapon type |
| The barrel points backwards | Card 1: **Flip the barrel** |
| There is no model file at this path | The file was moved or renamed. Choose it again on card 1 |
| A finger is in the air or inside the weapon | Card 2: **Lay fingers on the weapon**, then [Turn joints in 3D](/guide/grip#turn-joints-in-3d) |
| The fingers found nothing | Move the hand marker closer to the weapon |
| A turned joint looks wrong | **Turn joints in 3D**, select it and click **Reset selected joints** |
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
| The hand holds air after the foregrip comes off | Export again with 1.3.0 or newer |
| A part cannot be removed | Separate it on card 3 and export again |

## Still stuck?

[Report a bug](/report). Add the versions you use and the error message.

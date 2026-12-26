# Godot (experimental)

::: warning Not tested yet
The Godot scripts mirror the Unity ones, but the player controller has not been run in Godot yet. Expect to fix small things.
:::

For Godot 4.3 or newer.

1. Copy the content of `engines/godot/demo/` and the scripts `forge_player.gd`, `forge_viewmodel.gd`, `forge_spring.gd` and `forge_weapon_settings.gd` into one new folder.
2. Add `weapon.glb`, `arms.glb` and `weapon_contract.json` from your export.
3. Open the folder in Godot, wait for the import and press <kbd>F5</kbd>.

Keys are the same as in [Unity](/engines/unity#controls). Of the attachments only the foregrip comes off.

## In your own game

Add a CharacterBody3D with `forge_player.gd` and set **Weapon Scene**, **Arms Scene** and **Contract Path**. Add `*.json` to the non-resource files of your export preset.

## Recoil and sounds

Create a resource of type `ForgeWeaponSettings` and save it as `weapon_settings.tres`. It has the same values, sound slots and handling styles as in [Unity](/engines/tuning). The signal `audio_event` is raised for every event.

# Unity

For Unity 6 with URP.

![An imported rifle in a Unity scene](/media/hero.jpg)

## Import a weapon

1. *Window → Package Manager → + → Install package from disk* and pick `engines/unity/package.json`.
2. Open a scene. Keep a copy of it, the importer adds a player and turns the main camera off.
3. Choose **FPS Forge → Import export folder...** and pick the export folder.
4. Wait for `Forge check PASS` in the Console and press Play.

The importer compares the hands in every clip with Blender. If anything differs, it says `Forge check FAILED`, lists the reasons and creates no player.

Everything lands in `Assets/ForgeWeapons/<asset_id>`.

## Controls

| Key | Action | Key | Action |
|---|---|---|---|
| WASD, Shift | Move, sprint | R | Reload |
| C, Space | Crouch, jump | V | Pull the bolt |
| Q, E | Lean | T | Inspect |
| Wheel | Walking speed | B | Jam |
| Left mouse | Fire | H | Holster |
| Right mouse | Aim | X | Auto or semi |
| 1, 2, 3 | Optic, muzzle, foregrip | N | Second malfunction, a stuck case on a pistol |
| G | Grenade: hold and let go, a short tap tosses it | F | Quick stab with the knife |
| 4 | Knife: left cuts, right thrusts, T is a trick | J, K | Bandage, injection |
| Esc | Free the cursor | | |

## Attachments

Press <kbd>1</kbd>, <kbd>2</kbd> or <kbd>3</kbd> to take a part off and again to put it back. Only parts you separated in Blender can be removed.

The short clips on this page come from the [playable Three.js demo](/engines/threejs). It plays the same exported clips with the same keys. The pictures are from Unity.

<Clip name="game_optic" caption="Key 1: optic" />
<Clip name="game_muzzle" caption="Key 2: suppressor" />
<Clip name="game_grip" caption="Key 3: foregrip, the hand moves to the handguard" />

Without the foregrip the controller plays the `_Bare` version of every clip, so the hand keeps holding the handguard.

The muzzle flash, sight line and support hand follow what is mounted. To set a loadout from code without animation:

```csharp
GetComponent<FPSForge.ForgeAttachments>().Set("muzzle", false);
```

## Shooting and reloading

![Hip fire in Unity with a brass case in the air](/media/unity_fire.jpg)
*Hip fire in Unity*

![Aiming through the optic in Unity](/media/unity_aim.jpg)
*Aiming through the optic in Unity*

Bullets leave along the barrel, so recoil and sway move the next shot.

<Clip name="game_fire" caption="Hip fire and aiming" />
<Clip name="game_reload" caption="Reload from empty" />
<Clip name="game_jam" caption="Key N on a pistol: a stuck case" />

*Example models for demonstration, CC BY 4.0, cut and rigged with FPS Forge Kit. [Credits](/credits)*

Next: [Recoil, sway and sounds](/engines/tuning).

## The scripts

Each script has one job, so you can keep the ones you like and replace the rest.

| Script | Job |
|---|---|
| ForgePlayerMotor | Movement, stance, lean, look |
| ForgeProceduralRig | Sway, bob, aiming, recoil, wall pushback |
| ForgeWeaponRuntime | Shooting, reloading, clips |
| ForgeWeaponSettings | Values and sounds of one weapon |
| ForgeWeaponAudio | Sound events |
| ForgeAttachments | Optic, muzzle device, foregrip |
| ForgeContractLoader | Sockets, size and weight |

## Your own controller

`weapon.fbx` and `arms.fbx` work without our scripts. Put both under one node at the same position and play the clip of the same name on both Animators.

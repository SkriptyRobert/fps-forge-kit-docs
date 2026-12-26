# Recoil, sway and sounds

Select `<asset_id>_settings` in `Assets/ForgeWeapons/<asset_id>`. All values of one weapon are there. Importing the weapon again never overwrites them, and changes made during Play are kept.

## Values

| Group | Setting | Default |
|---|---|---|
| Firing | Rounds per minute | 700 |
| | Magazine | 30 |
| | Automatic | on |
| | Sprint to fire | 0.2 s |
| Recoil | Kick back | 0.045 m |
| | Kick up | 4.5° |
| | Kick side | 1.2° |
| | Camera kick | 1.6° |
| Aiming | Hip / aim field of view | 75° / 55° |
| | Aim time | 0.18 s |
| Sway and bob | Sway degrees | 1.4° |
| | Bob height | 0.008 m |
| Wall | Pull back, raise | 0.28 m, 30° |
| Muzzle device | Muzzle Removal: Auto, Screw or Quick | Auto, pulls off devices shorter than 9 cm |
| Handling | From Export, a style or Custom | From Export |

Walking, sprinting and mouse speed are on `ForgePlayerMotor` of the player object.

A shot leaves along the line the weapon points at in that moment, so the kick of one round moves the next.

::: tip A stronger weapon
Raise **Kick up** and **Camera kick** together. Kick up moves the weapon, camera kick moves the view.
:::

## Handling style

The weapon moves in the [style you picked in Blender](/guide/animations#handling-style). **Handling** replaces it for this weapon: recoil, sway and springs change at once and the clips play at the tempo of the new style. How far the weapon leans inside a clip changes only with a new export.

## Sounds

The kit ships no sound files. Drag your `.wav` or `.ogg` files into the slots of the same settings asset. Timing is already done: the add-on writes the exact moment of every event into the export.

| Event | When it plays |
|---|---|
| equip, holster | The clip starts |
| fire | Every shot |
| mag_out, mag_in, mag_tap | The magazine leaves, seats, gets a tap |
| bolt_pull, bolt_release | The handle goes back and is let go |
| muzzle_twist, muzzle_off, muzzle_on | Each turn, off, seated |
| optic_off, optic_on | The optic leaves or meets the rail |
| grip_off, grip_on | The foregrip leaves or meets the rail |

**Pitch variation** changes every sound a little, 0.05 means ±5 %.

To hook effects or gameplay to the same moments:

```csharp
GetComponent<FPSForge.ForgeWeaponAudio>().Triggered += name =>
{
    if (name == "mag_out") Debug.Log("Magazine is out");
};
```

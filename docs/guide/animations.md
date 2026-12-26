# Animations

Card **4 Clips** plays the clips on your weapon. There are 25, the menu shows those that suit the weapon. They run at 30 fps and the weapon and arms always share the same clip name.

| Clip | Length | | Clip | Length |
|---|---|---|---|---|
| Idle | 2.0 s | | Fire_ADS | 0.6 s |
| Walk | 1.1 s | | Equip | 0.8 s |
| Sprint | 0.8 s | | Holster | 0.7 s |
| Reload_Tactical | 2.4 s | | Inspect | 3.7 s |
| Reload_Empty | 3.0 s | | Malfunction | 3.5 s |
| Bolt_Pull | 1.0 s | | Muzzle_Off / Muzzle_On | 3.2 s |
| Fire | 0.6 s | | Optic_Off / Optic_On | 3.0 s |
| ADS | 1.0 s | | Muzzle_Quick_Off / _On | 2.2 s |
| Stovepipe (pistol) | 3.2 s | | Grip_Off / Grip_On | 2.7 s |
| Pistol_Inspect (pistol) | 4.0 s | | AR_Malfunction2 (long guns) | 6.9 s |
| | | | SMG_Malfunction (long guns) | 4.1 s |

<Clip name="reload_empty" caption="Reload_Empty: magazine out, magazine in, bolt" />
<Clip name="muzzle_off" caption="Muzzle_Off: the hand unscrews the suppressor" />
<Clip name="optic_off" caption="Optic_Off: the hand takes the optic from above" />

`Muzzle_Quick_Off` and `Muzzle_Quick_On` pull the device off instead of unscrewing it. The controllers pick them for devices shorter than 9 cm, or as you set [Muzzle Removal](/engines/tuning#values).

<Clip name="game_quick" caption="Muzzle_Quick_Off and Muzzle_Quick_On in the demo range" />

## Fine tune the grip

The buttons with the pause sign freeze the clip at the moment the hand touches the magazine, handle, suppressor, optic or foregrip. Then adjust **Hand offset**, **Hand rotation** and the fingers.

<Clip name="tune" caption="Setting how the hand holds the optic" />

The change applies only around the contact, the rest of the clip stays as it was. **Reset** brings the default back.

The fingers follow the real shape of your optic and suppressor. Version 1.4.0 computes both holds again, so corrections of the optic and the suppressor saved in an older version are left out. Set them again if you still need them.

## Handling style

Two games made with the kit do not have to move alike. **Handling style** on card 4 changes how the weapon behaves in every action. The hands keep their grip, only the motion between the holds changes.

| Style | Feels like |
|---|---|
| Balanced | The usual motion |
| Tactical | Quick and tidy, little sway |
| Heavy | Slower, the weapon has mass and hits hard at contacts |
| Arcade | Fast, with a big spring |
| Shaky | Unrest in the hands, for a tired or scared character |

**Own values** opens the six numbers behind a style: tempo, lean to the hand, weapon response, bounce, contact strength and unrest of the hands. 1.00 is the usual value.

The export carries the style and the controllers in Unity, Three.js and Godot follow it. [Change it in the game](/engines/tuning#handling-style)

## Without the foregrip

When you separate the foregrip, every clip gets a second version named `_Bare`, where the hand holds the handguard. The Unity and Three.js controllers switch the versions for you.

The add-on only proposes this hold. You decide how it looks, in **Hold without the foregrip** on card 4:

1. **Show** takes the foregrip off in Blender.
2. **Lay fingers on the weapon** closes the fingers, **Turn the hand in 3D** and the sliders correct the rest.
3. **Lock the hold** saves it. Nothing computes it again, not even when you move a marker or cut another part.

**Unlock and edit** opens it again, **New proposal** starts over. Card 5 reminds you if the hold is not locked yet.

<Clip name="grip_off" caption="Grip_Off: the foregrip comes off and the hand returns to the handguard" />
<Clip name="game_bare" caption="Reload without the foregrip in the demo range" />

## First person check

Click **FPS / 3D** to look through the game camera.

<Clip name="first_person" caption="The view your player will have" />

*Example models for demonstration, CC BY 4.0, cut and rigged with FPS Forge Kit. [Credits](/credits)*

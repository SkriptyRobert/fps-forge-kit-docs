## 1.5.0 (2026-12-30)

### New

* add detailed gloves, field sleeves, wrist gear and weathered skin
* add knife, bandage and injection clips
* add pump, turning bolt, front loading and grenade clips
* bring your own grenade and knife, with a hold you can tune and lock
* **engines:** add knife control and the exported grenade and knife to Unity and Godot
* hold the knife in a saber grip and let it fly in the spin
* play the aid clips and change weapons at run time in Unity
* **three:** add knife control, close camera, scope picture and parts to choose from
* **unity:** let a game leave out the start of the clip Equip
* work a bolt handle on the right side with the firing hand

### Fixed

* **engines:** steady rate of fire in Three.js and Godot as well
* leave out clips for parts the weapon does not have
* ship the models of the grenade and the knife
* throw the knife lower and quicker, so it keeps away from the eyes
* **unity:** a person or a loose body in front of the player no longer lifts the weapon
* **unity:** keep the sights in line after a change of weapons while leaning or aiming
* **unity:** rate of fire no longer depends on the frame rate

### Faster

* **unity:** measure attachments without copying their meshes

## 1.4.1 (2026-12-27)

### Fixed

* polish the packaged guides

## 1.4.0 (2026-12-26)

### New

* **engines:** follow the handling style of the export and change it while the game runs
* lock the hold without the foregrip, choose a handling style and pull the trigger
* wrap the hand around the real shape of the optic and keep the wrist straight

### Fixed

* keep the shape of a bent elbow
* keep the thumb beside the optic instead of closing it underneath

## 1.3.0 (2026-12-26)

### New

* add AR and SMG malfunction clips and fix see-through downloads
* add elbow angle controls to hands contract, wizard, and API
* add pistol slide rack, jam and inspect clips and a relaxed wrist button
* **engines:** follow the recoil with shots and the dot, play the long gun malfunctions
* **engines:** let every shot follow the recoil, add brass cases, bullet holes and the hold without the foregrip
* **engines:** play the pistol clips and the case_out sound
* fit optic and muzzle holds to the weapon and add quick muzzle removal
* give actions weight and fit a hold of its own for a weapon without the foregrip
* shots and the red dot follow the recoil of the weapon in three.js
* Three.js and TypeScript first person controller
* turn single finger joints and the palm in 3D and lay fingers on the weapon in one click

### Fixed

* **engines:** cycle the bolt on shots fired down the sights
* **engines:** keep the muzzle at the end of the barrel after the suppressor comes off
* **release:** ship the whole kit to itch.io, not only the add-on
* **three:** measure skinned parts correctly and see through the optic while aiming

## 1.2.1 (2026-12-25)

### Fixed

* **hands:** remove the dark patch on the forearm skin

## 1.2.0

### New

* Wizard with five cards, live cuts and undo of a cut
* Male and female hands with skin tones, hair, tattoos, gloves and sleeves
* 17 clips, including taking the optic and muzzle device off and on
* Unity importer that builds a playable prefab and checks it against Blender
* First person controllers for Unity and Godot, one settings asset per weapon, sound events
* Commands for AI agents

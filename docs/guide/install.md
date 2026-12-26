# Install

## Requirements

- Blender 5.x (tested with 5.3 on Windows)
- Unity 6 with URP for the Unity importer
- Node.js 22 or newer for the [Three.js controller](/engines/threejs)
- `fps_forge_kit.zip`, the add-on package

## Blender

1. Open Blender.
2. Drag `fps_forge_kit.zip` into the window and confirm.
3. In the 3D view press <kbd>N</kbd> and open the **FPS Forge** tab.
4. Click **English**.

You can also use *Edit → Preferences → Get Extensions*, then *Install from Disk* in the top right menu.

::: tip Updating
Install the new ZIP the same way and restart Blender. Save your scene first.
:::

## What is in the package

Unzip the whole kit first. `START_HERE.md` leads you through it.

| Folder | Content |
|---|---|
| `dist` | `fps_forge_kit.zip` for Blender and `Forge_Arms.blend` with the hands |
| `engines` | Controllers for [Unity](/engines/unity), [Three.js](/engines/threejs) and [Godot](/engines/godot) |
| `pipelines` | [Command line](/reference/cli) for batches |
| `contracts` | Format of the JSON files |
| `AGENTS.md`, `.claude/skills` | Instructions for [AI agents](/reference/agents) |

# FPS Forge Kit documentation

**[Read the documentation](https://skriptyrobert.github.io/fps-forge-kit-docs/)**

FPS Forge Kit is a Blender add-on that turns a static 3D weapon model into a first person weapon with hands, removable attachments and 25 baked clips, ready for Unity and Three.js.

![A weapon prepared with FPS Forge Kit, running in Unity](docs/public/media/hero.jpg)

This repository contains the documentation only. The add-on and the demo model are not included.

## Edit the site

```sh
npm ci
npm run dev
```

Pages are Markdown files in `docs/`. Every push to `main` builds and publishes the site.

## Versions

Versions and [CHANGELOG.md](CHANGELOG.md) are generated from commit messages:

| Commit | Version |
|---|---|
| `fix: ...` or `docs: ...` | 1.0.0 → 1.0.1 |
| `feat: ...` | 1.0.0 → 1.1.0 |
| `feat!: ...` | 1.0.0 → 2.0.0 |

## Demo weapon

"AR-15" by [IVA (@dxmhl)](https://sketchfab.com/3d-models/ar-15-8f566f036a87474b804c493397d0e3f3), licensed under [CC Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Modified (cut and rigged for demo purposes) using FPS Forge Kit. The model file is not in this repository.

## Licences

This documentation is licensed under [GPL-3.0-or-later](LICENSE). The kit it describes: Blender add-on GPL-3.0-or-later, Unity, Three.js and Godot scripts MIT, bundled hands Royalty-Free Commercial (No Attribution). The demo weapon in the pictures and videos stays CC BY 4.0.

Contact: robert.pesout@gmail.com

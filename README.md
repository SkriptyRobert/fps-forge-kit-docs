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

Changes go into `dev` first and reach `main` through a pull request. `setup/check_branches.sh` lists work that a version would miss; `git config core.hooksPath .githooks` turns on the check before a push to `main`.

## Versions

Versions and [CHANGELOG.md](CHANGELOG.md) are generated from commit messages:

| Commit | Version |
|---|---|
| `fix: ...` or `docs: ...` | 1.0.0 → 1.0.1 |
| `feat: ...` | 1.0.0 → 1.1.0 |
| `feat!: ...` | 1.0.0 → 2.0.0 |

## Demo weapons

"AR-15" by [IVA (@dxmhl)](https://sketchfab.com/3d-models/ar-15-8f566f036a87474b804c493397d0e3f3), licensed under [CC Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). "[SMG Kriss V](https://sketchfab.com/3d-models/smg-kriss-v-5d2a5e8bff1445a78aea42c8da7485d8)" by NanouJune and "[Kimber 1911](https://sketchfab.com/3d-models/kimber-1911-12b70050f764456fb4db69a37a96c505)" by m.daneshyab, both under the same licence. All modified (cut and rigged for demo purposes) using FPS Forge Kit. The source models are not in this repository.

## Licences

This documentation is licensed under [GPL-3.0-or-later](LICENSE). The kit it describes: Blender add-on GPL-3.0-or-later, Unity, Three.js and Godot scripts MIT, bundled hands Royalty-Free Commercial (No Attribution). The demo weapons in the pictures, videos and playable demo stay CC BY 4.0.

Contact: robert.pesout@gmail.com

# Command line

The same jobs as the panel, for batches and build servers. Run the commands from the kit folder in PowerShell. Every job needs a new output folder.

```powershell
$py = '.\.venv\Scripts\python.exe'
$cli = 'pipelines/forge_cli.py'
```

**1. Prepare** a draft with proposed markers:

```powershell
& $py $cli prepare --source local/rifle.glb --asset rifle --type RIFLE --out out/rifle/prep
```

**2. Check** the markers. Open `out/rifle/prep/anchors.json`, or load it in the panel as *Anchors JSON*, and set `review` to `approved`.

**3. Build** the preview:

```powershell
& $py $cli build --source local/rifle.glb --anchors out/rifle/prep/anchors.json --out out/rifle/build
```

**4. Export** after you have looked at `proof_sheet.png`. Pass the `review_id` printed by the build:

```powershell
& $py $cli export --source local/rifle.glb --anchors out/rifle/prep/anchors.json --build out/rifle/build --approval <review_id> --out out/rifle/final
```

## Another handling style

The same approved build can be exported in another [handling style](/guide/animations#handling-style). The holds stay as you approved them. `--clips-only` leaves the meshes out.

```powershell
& $py $cli export --source local/rifle.glb --anchors out/rifle/prep/anchors.json --build out/rifle/build --approval <review_id> --handling HEAVY --clips-only --out out/rifle/heavy
```

## Your own grenade or knife

`held` sizes the model and lays it into the hand. Put the file it writes beside `anchors.json`, then build and look at the preview again.

```powershell
& $py $cli held --source local/grenade.glb --thing frag --out out/rifle/frag
```

## Results and options

Each command prints one line of JSON and returns 0 for PASS or 1 for FAIL.

| Option | Meaning |
|---|---|
| `--type` | PISTOL, SMG, RIFLE, LONG, KNIFE, AUTO or KEEP |
| `--length` | Exact length in metres |
| `--forward`, `--up` | Axes of the source, for example `--forward=-X` |
| `--static-copy` | Drop the rig of the source on the copy |
| `--handling` | STANDARD, TACTICAL, HEAVY, ARCADE or SHAKY for this export |
| `--clips-only` | Export bones and clips without meshes |
| `--thing` | frag or knife, for `held` |
| `--frag-model`, `--knife-model` | Your model, if it is not beside `anchors.json` |
| `--blender` | Path to Blender if it is not found |

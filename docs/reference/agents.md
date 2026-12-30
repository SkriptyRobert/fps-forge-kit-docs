# AI agents

Open the unzipped kit folder in your AI assistant. `AGENTS.md` gives it the rules and the code map, `.claude/skills` has ready tasks and `pipelines/README.md` the commands.

An assistant with access to your Blender can set up a weapon with you. It uses the same functions as the buttons, so you can take over at any moment.

```python
import bpy, json

def forge(cmd, **args):
    bpy.ops.forge.api(request=json.dumps(dict(args, cmd=cmd)))
    return json.loads(bpy.context.window_manager.forge_reply)

forge("state")
```

| Command | Purpose |
|---|---|
| `help`, `state` | List the 22 commands with parameters, read the whole setup |
| `load`, `turn` | Load a model, change its axes |
| `set_size`, `set_point` | Size and markers |
| `cut`, `uncut`, `show_part` | Parts |
| `play`, `set_hands`, `tune_grip` | Clips, fingers, look, hold |
| `seat_fingers`, `pose_hand` | Lay the fingers on the weapon, turn single joints and the palm |
| `bare_hold` | Tune and lock the hold without the foregrip |
| `held_model`, `frag_hold`, `knife_hold` | Your own grenade and knife, lock their hold |
| `set_style` | Handling style |
| `preview`, `build`, `export` | Preview and export |

Every reply has `ok`, `revision`, `next` and `errors` with a suggested fix. Lengths are in metres.

## Save tokens

Asking an AI to write first person hands, grips and reloads from scratch usually means many rounds of code, screenshots and corrections, and you pay for each of them with tokens or your plan limit.

Here that work is already done. The assistant sends short commands such as `seat_fingers` or `set_style` and gets a short reply with the next step. Hands, clips and the engine controller come from the kit, so there is nothing to generate again.

You can also do everything with the buttons in Blender, without any AI. How much you save depends on your assistant and your weapon.

## You stay in charge

`build` needs the revision you looked at and `export` needs the ID of the finished preview. If anything changes in between, both stop working and a new preview is needed. An agent should pass them only after you say yes.

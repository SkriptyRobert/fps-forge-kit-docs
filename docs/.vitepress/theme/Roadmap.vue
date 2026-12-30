<script setup lang="ts">
import { ref } from 'vue'

type Area = 'Blender' | 'Hands' | 'Animation' | 'Engines' | 'AI agents'
const areas: Area[] = ['Blender', 'Hands', 'Animation', 'Engines', 'AI agents']
const picked = ref<Area | null>(null)

// Order inside a stop is the order of work. No dates here on purpose.
const stops: { state: string; name: string; about: string; items: [Area, string, string][] }[] = [
  { state: 'done', name: 'Shipped', about: 'Versions 1.0 to 1.4', items: [
    ['Blender', 'Wizard with live cuts', 'Five cards from a static model to an export, every cut can be undone.'],
    ['Hands', 'Hands with a look', 'Male and female, gloves, sleeves, tattoos and skin tones.'],
    ['Animation', '25 clips with weight', 'Reloads, jams, inspects and attachments, fitted to your weapon.'],
    ['Animation', 'Handling styles', 'Tactical, Heavy, Arcade, Shaky or your own numbers, so two games do not move alike.'],
    ['Hands', 'Hold without the foregrip', 'Tune it, lock it and nothing computes it again.'],
    ['Engines', 'Unity and Three.js controllers', 'Recoil, sway, sounds and attachments work after the import.'],
    ['AI agents', 'Commands for agents', 'An assistant sets up a weapon with you in your open Blender.']
  ] },
  { state: 'now', name: 'New in 1.5', about: 'You are here', items: [
    ['Animation', 'Knife and grenade', 'Cuts, thrusts, tricks and throws beside any weapon, with models included.'],
    ['Blender', 'Your own knife and grenade', 'Load a model, set the hold with sliders and lock it.'],
    ['Animation', 'Pump and bolt action', 'Shotguns loaded shell by shell, rifles with a bolt handle, launchers loaded from the front.'],
    ['Hands', 'New gloves and wrist gear', 'Detailed gloves, field sleeves, watch, compass and paracord.'],
    ['Engines', 'Close camera, scopes and parts', 'Hands close to the eye, a picture inside the scope and several optics to swap. Three.js first.']
  ] },
  { state: 'next', name: 'Next', about: 'What we want to do first', items: [
    ['Engines', 'Scopes and parts in Unity', 'What the Three.js controller can do with optics, in Unity too.'],
    ['Blender', 'Library of holds', 'Save a hold or a style and use it on another weapon.'],
    ['Hands', 'More support holds', 'Angled grip, hand stop and thumb over the barrel in one click.'],
    ['Engines', 'Godot out of experimental', 'The controller tested in the engine, with all attachments.'],
    ['AI agents', 'Agents that see the grip', 'Close pictures of both hands with every answer.']
  ] },
  { state: 'later', name: 'Later', about: 'Ideas we like', items: [
    ['Animation', 'Revolvers', 'A set of clips for a weapon with a cylinder.'],
    ['Engines', 'Unreal Engine', 'An importer and a controller like the one for Unity.'],
    ['Hands', 'Left handed players', 'The same weapon held the other way round.'],
    ['Engines', 'Third person', 'The clips on a full body character.']
  ] }
]
</script>

<template>
  <section class="roadmap">
    <div class="roadmap-areas" role="group" aria-label="Show one area">
      <button type="button" :aria-pressed="picked === null" @click="picked = null">Everything</button>
      <button v-for="a in areas" :key="a" type="button" :aria-pressed="picked === a" @click="picked = picked === a ? null : a">{{ a }}</button>
    </div>
    <ol class="roadmap-stops">
      <li v-for="s in stops" :key="s.name" :class="['roadmap-stop', s.state]">
        <div class="roadmap-rail" aria-hidden="true"><i /></div>
        <h2>{{ s.name }}</h2>
        <p class="roadmap-about">{{ s.about }}</p>
        <ul>
          <li v-for="[area, title, text] in s.items" :key="title" :class="{ faded: picked && picked !== area }">
            <em>{{ area }}</em>
            <strong>{{ title }}</strong>
            <span>{{ text }}</span>
          </li>
        </ul>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.roadmap { margin: 28px 0 40px; }
.roadmap-areas { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 36px; }
.roadmap-areas button { padding: 6px 16px; border: 1px solid var(--vp-c-divider); border-radius: 999px; font-size: 14px; font-weight: 600; color: var(--vp-c-text-1); transition: border-color .2s; }
.roadmap-areas button:hover { border-color: var(--vp-c-brand-1); }
.roadmap-areas button[aria-pressed='true'] { border-color: transparent; background: linear-gradient(100deg, #f7df1e, #ffab4a); color: #111; }
.roadmap-areas button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.roadmap ol, .roadmap ul { margin: 0; padding: 0; list-style: none; }
.roadmap-stops { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.roadmap-stop { margin: 0; padding: 0 8px; }

/* The rail runs through all stops: slots like on a weapon, filled up to today */
.roadmap-rail { position: relative; height: 26px; margin: 0 -8px 18px; background: repeating-linear-gradient(90deg, var(--fill) 0 14px, transparent 14px 20px); --fill: var(--vp-c-divider); }
.roadmap-rail i { position: absolute; top: 50%; left: 8px; width: 38px; height: 38px; border: 4px solid var(--vp-c-bg); border-radius: 50%; background: var(--vp-c-gray-1); transform: translateY(-50%); }
.done .roadmap-rail { --fill: #d97a17; }
.now .roadmap-rail { --fill: #ffab4a; }
.done .roadmap-rail i { background: #d97a17; }
.done .roadmap-rail i::after { content: ''; position: absolute; left: 11px; top: 6px; width: 8px; height: 14px; border: solid #111; border-width: 0 3px 3px 0; transform: rotate(45deg); }
.now .roadmap-rail i { background: #ffd23c; box-shadow: 0 0 0 5px rgba(255, 171, 74, .35); }
.next .roadmap-rail i { background: var(--vp-c-bg); box-shadow: inset 0 0 0 4px #d97a17; }
.later .roadmap-rail i { background: var(--vp-c-bg); box-shadow: inset 0 0 0 3px var(--vp-c-gray-1); }

.roadmap h2 { margin: 0; padding: 0; border: 0; font-size: 22px; line-height: 1.3; }
.roadmap-about { margin: 2px 0 16px; font-size: 14px; line-height: 1.5; color: var(--vp-c-text-2); }
.now .roadmap-about { font-weight: 700; color: var(--vp-c-brand-1); }
.roadmap ul { display: grid; gap: 10px; }
.roadmap ul li { display: flex; flex-direction: column; gap: 3px; margin: 0; padding: 12px 14px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); transition: opacity .2s; }
.roadmap .now ul li { border-color: #d97a17; }
.roadmap .later ul li { border-style: dashed; background: none; }
.roadmap ul li.faded { opacity: .28; }
.roadmap em { font-style: normal; font-size: 12px; font-weight: 600; line-height: 1.4; color: var(--vp-c-brand-1); }
.roadmap strong { font-size: 15px; line-height: 1.35; }
.roadmap span { font-size: 13.5px; line-height: 1.5; color: var(--vp-c-text-2); }

@media (max-width: 960px) {
  .roadmap-stops { grid-template-columns: 1fr; }
  .roadmap-stop { position: relative; padding: 0 0 36px 50px; }
  .roadmap-rail { position: absolute; top: 0; bottom: 0; left: 6px; width: 18px; height: auto; margin: 0; background: repeating-linear-gradient(180deg, var(--fill) 0 14px, transparent 14px 20px); }
  .roadmap-rail i { top: 16px; left: -10px; }
}
@media (prefers-reduced-motion: reduce) { .roadmap * { transition: none; } }
</style>

<script setup lang="ts">
import { withBase } from 'vitepress'

// The first one is the large picture.
const weapons = [
  { file: 'ar15', name: 'AR-15', kind: 'Rifle' },
  { file: 'vector', name: 'Kriss Vector', kind: 'SMG' },
  { file: 'kimber', name: 'Kimber 1911', kind: 'Pistol' }
]
</script>

<template>
  <div class="weapons">
    <a v-for="w in weapons" :key="w.file" class="weapon" href="https://bertsoftware.itch.io/fps-forge-kit-demo" target="_blank" rel="noreferrer">
      <img :src="withBase(`/media/weapon_${w.file}.jpg`)" width="720" height="430" :alt="`${w.name} in first person in the demo range`" />
      <span><em>{{ w.kind }}</em> {{ w.name }}</span>
    </a>
    <div class="story">
      <ol>
        <li><strong>3 static models</strong><small>free from Sketchfab</small></li>
        <li class="kit"><strong>FPS Forge Kit</strong><small>hands, parts, 25 clips</small></li>
        <li><strong>3 playable weapons</strong><small>try them in the demo</small></li>
      </ol>
      <p>
      Original models:
      <a href="https://sketchfab.com/3d-models/ar-15-8f566f036a87474b804c493397d0e3f3" target="_blank" rel="noopener">AR-15</a> by IVA,
      <a href="https://sketchfab.com/3d-models/smg-kriss-v-5d2a5e8bff1445a78aea42c8da7485d8" target="_blank" rel="noopener">Kriss V</a> by NanouJune,
      <a href="https://sketchfab.com/3d-models/kimber-1911-12b70050f764456fb4db69a37a96c505" target="_blank" rel="noopener">Kimber 1911</a> by m.daneshyab,
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, modified
      </p>
    </div>
  </div>
</template>

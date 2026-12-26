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
    <a v-for="w in weapons" :key="w.file" class="weapon" :href="withBase('/play/index.html')" target="_self">
      <img :src="withBase(`/media/weapon_${w.file}.jpg`)" width="720" height="430" :alt="`${w.name} in first person in the demo range`" />
      <span><em>{{ w.kind }}</em> {{ w.name }}</span>
    </a>
  </div>
</template>

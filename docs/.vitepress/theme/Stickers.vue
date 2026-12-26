<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <div class="slaps">
    <a class="slap slap-vibe" :href="withBase('/reference/agents')">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H4zM2 19h20M8 9l2 2-2 2M12.500 13H16" /></svg>
      <span><small>Targeted for</small>Vibecoders</span>
    </a>
    <a class="slap slap-noob" :href="withBase('/guide/quick-start')">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 5 5.500c0 3-1 5-2.700 5-2 0-2.300-3-4.300-3H9c-2 0-2.300 3-4.300 3C3 17.500 2 15.500 2 12.500A5 5 0 0 1 7 7zM7.500 9.500v3M6 11h3M15.500 11h.01M18 10h.01" /></svg>
      <span><small>100 %</small>Noob friendly</span>
    </a>
    <a class="slap slap-save" :href="withBase('/reference/agents#save-tokens')">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6" /></svg>
      <span><small>Not a million retries</small>Saves AI tokens</span>
    </a>
  </div>
</template>

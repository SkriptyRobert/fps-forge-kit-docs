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
  </div>
</template>

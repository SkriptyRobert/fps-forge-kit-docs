<script setup lang="ts">
import { withBase } from 'vitepress'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ name: string; caption?: string }>()
const video = ref<HTMLVideoElement>()
let watcher: IntersectionObserver | undefined

// Plays only while visible, and never on its own when the visitor prefers less motion.
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  watcher = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.value?.play().catch(() => {})
    else video.value?.pause()
  }, { threshold: 0.25 })
  if (video.value) watcher.observe(video.value)
})
onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <figure class="clip">
    <video ref="video" :src="withBase(`/media/${props.name}.mp4`)" :poster="withBase(`/media/${props.name}.jpg`)"
      :aria-label="props.caption" muted loop playsinline controls preload="none" />
    <figcaption v-if="props.caption">{{ props.caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const video = ref<HTMLVideoElement>()
const silent = ref(false)
let watcher: IntersectionObserver | undefined

const off = () => { removeEventListener('pointerdown', sound); removeEventListener('keydown', sound) }
function sound() {
  off()
  if (!video.value) return
  video.value.muted = false
  silent.value = false
  video.value.play().catch(() => {})
}

// Browsers allow sound only after the visitor touched the page. Until then the video runs silent.
onMounted(async () => {
  const v = video.value
  if (!v) return
  try { await v.play() } catch {
    v.muted = true
    silent.value = true
    addEventListener('pointerdown', sound)
    addEventListener('keydown', sound)
    await v.play().catch(() => {})
  }
  // Out of sight it pauses, so the shooting does not go on behind the reader.
  watcher = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) v.play().catch(() => {})
    else v.pause()
  }, { threshold: 0.2 })
  watcher.observe(v)
})
onBeforeUnmount(() => { off(); watcher?.disconnect() })
</script>

<template>
  <div class="range">
    <div class="range-frame">
      <video ref="video" :src="withBase('/media/product.mp4')" :poster="withBase('/media/product.jpg')" loop playsinline controls preload="auto"
        aria-label="Three static weapon models become playable: shots on the range, ten steps in Blender, an AI agent driving the add-on, then the same weapons in game" />
      <div class="ribbon"><span>FPS controller<br>included</span></div>
      <button v-if="silent" class="range-sound" type="button" @click="sound">🔊 Turn the sound on</button>
    </div>
    <a class="slap slap-buy" href="https://bertsoftware.itch.io/blender-fps-forge-kit" target="_blank" rel="noreferrer">
      <span>Broo, I need this shit.<b>Take my money!</b><small>Get FPS Forge Kit on itch.io →</small></span>
    </a>
    <p>Recorded in Blender and on the demo range. <a href="https://bertsoftware.itch.io/fps-forge-kit-demo" target="_blank" rel="noreferrer">Try the Three.js demo in your browser</a>, nothing to install.</p>
  </div>
  <div class="range">
    <h2>See it on the range</h2>
    <div class="range-frame">
      <video :src="withBase('/media/range.mp4')" :poster="withBase('/media/range.jpg')" playsinline controls preload="none" @play="video?.pause()"
        aria-label="Rifle, submachine gun and pistol in the Three.js demo: parts taken off, shots and a stuck case cleared by hand" />
    </div>
    <p>55 seconds of the Three.js demo. <a href="https://bertsoftware.itch.io/fps-forge-kit-demo" target="_blank" rel="noreferrer">Try it in your browser</a>.</p>
  </div>
</template>

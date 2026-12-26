<script setup lang="ts">
import { onMounted, reactive } from 'vue'

const areas = ['Blender add-on', 'Unity', 'Three.js', 'Godot (experimental)', 'Browser demo', 'Documentation']
const form = reactive({ area: areas[0], title: '', version: '', what: '', steps: '' })

onMounted(() => {
  const page = new URLSearchParams(location.search).get('page')
  if (page) { form.area = 'Documentation'; form.title = `Page ${page.slice(0, 80)}: ` }
})

function send() {
  // The names match the fields in .github/ISSUE_TEMPLATE/bug.yml. GitHub refuses very long addresses.
  const query = new URLSearchParams({ template: 'bug.yml', title: form.title, area: form.area, version: form.version })
  query.set('what', form.what.slice(0, 1500))
  query.set('steps', form.steps.slice(0, 1000))
  window.open(`https://github.com/SkriptyRobert/fps-forge-kit-docs/issues/new?${query}`, '_blank', 'noopener')
}
</script>

<template>
  <form class="report" @submit.prevent="send">
    <label>Where does it happen?<select v-model="form.area"><option v-for="a in areas" :key="a">{{ a }}</option></select></label>
    <label>Short title<input v-model="form.title" required maxlength="120" placeholder="Fingers go through the foregrip"></label>
    <label>Versions<input v-model="form.version" maxlength="120" placeholder="Kit 1.4.0, Blender 5.3, Unity 6"></label>
    <label>What happened, and what did you expect?<textarea v-model="form.what" required maxlength="1500" rows="5" /></label>
    <label>Steps to repeat it<textarea v-model="form.steps" maxlength="1000" rows="4" placeholder="1. Load a GLB" /></label>
    <button type="submit">Continue on GitHub →</button>
  </form>
</template>

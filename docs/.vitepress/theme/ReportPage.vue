<script setup lang="ts">
import { useData, withBase } from 'vitepress'
const { page } = useData()
</script>

<template>
  <a v-if="page.relativePath !== 'report.md'" class="report-page" :href="withBase(`/report?page=${encodeURIComponent(page.relativePath.replace(/\.md$/, ''))}`)">Something wrong on this page? Report it</a>
</template>

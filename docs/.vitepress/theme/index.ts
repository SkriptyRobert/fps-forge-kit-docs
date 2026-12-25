import DefaultTheme from 'vitepress/theme'
import { withBase } from 'vitepress'
import Clip from './Clip.vue'
import Hero from './Hero.vue'
import { h } from 'vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'home-hero-image': () => h(Hero),
    'home-hero-info-before': () => h('a', { class: 'sticker', href: withBase('/engines/threejs') }, 'Three.js & TypeScript ready') }),
  enhanceApp({ app }) {
    app.component('Clip', Clip)
  }
}

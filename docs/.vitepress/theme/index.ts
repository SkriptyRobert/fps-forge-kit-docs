import DefaultTheme from 'vitepress/theme'
import Clip from './Clip.vue'
import Hero from './Hero.vue'
import { h } from 'vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'home-hero-image': () => h(Hero) }),
  enhanceApp({ app }) {
    app.component('Clip', Clip)
  }
}

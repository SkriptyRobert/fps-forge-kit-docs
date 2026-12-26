import DefaultTheme from 'vitepress/theme'
import { withBase } from 'vitepress'
import Clip from './Clip.vue'
import Weapons from './Weapons.vue'
import RangeVideo from './RangeVideo.vue'
import Roadmap from './Roadmap.vue'
import Stickers from './Stickers.vue'
import Report from './Report.vue'
import ReportPage from './ReportPage.vue'
import { h } from 'vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'doc-footer-before': () => h(ReportPage),
    'home-hero-image': () => h(Weapons),
    'home-hero-after': () => h(RangeVideo),
    'home-hero-actions-after': () => h(Stickers),
    'home-hero-info-before': () => h('a', { class: 'sticker', href: withBase('/engines/threejs') }, 'Three.js & TypeScript ready') }),
  enhanceApp({ app, router }) {
    // count.js counts the first page itself. Later pages change without a reload.
    if (typeof window !== 'undefined') {
      let counted = window.location.pathname
      router.onAfterRouteChange = () => {
        const path = window.location.pathname
        if (path === counted) return
        counted = path
        ;(window as any).goatcounter?.count?.({ path })
      }
    }
    app.component('Clip', Clip)
    app.component('Roadmap', Roadmap)
    app.component('Report', Report)
  }
}

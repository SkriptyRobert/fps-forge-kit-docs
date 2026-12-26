import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'FPS Forge Kit',
  description: 'Turn any 3D weapon model into a first person weapon with hands, clips and removable attachments.',
  base: '/fps-forge-kit-docs/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['script', { 'data-goatcounter': 'https://fpsforgekit.goatcounter.com/count', async: '', src: 'https://gc.zgo.at/count.js' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/fps-forge-kit-docs/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#ff9628' }],
    ['meta', { property: 'og:title', content: 'FPS Forge Kit' }],
    ['meta', { property: 'og:description', content: 'Any 3D weapon model, ready for first person in Unity and Three.js.' }],
    ['meta', { property: 'og:image', content: 'https://skriptyrobert.github.io/fps-forge-kit-docs/media/hero.jpg' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    search: { provider: 'local' },
    outline: [2, 3],
    nav: [
      { text: 'Guide', link: '/guide/quick-start', activeMatch: '/guide/' },
      { text: 'Engines', link: '/engines/unity', activeMatch: '/engines/' },
      { text: 'Reference', link: '/reference/export', activeMatch: '/reference/' },
      { text: 'Three.js demo', link: 'https://bertsoftware.itch.io/fps-forge-kit-demo' },
      { text: 'Video', link: '/video' },
      { text: 'Roadmap', link: '/roadmap' },
      { text: 'Help', items: [
        { text: 'Report a bug', link: '/report' },
        { text: 'Troubleshooting', link: '/reference/troubleshooting' },
        { text: 'Contact', link: '/credits#contact' }
      ] },
      { text: 'Changelog', link: '/changelog' }
    ],
    sidebar: [
      { text: 'Start here', items: [
        { text: 'What it does', link: '/guide/what-it-does' },
        { text: 'Video', link: '/video' },
        { text: 'Install', link: '/guide/install' },
        { text: 'Quick start', link: '/guide/quick-start' }
      ] },
      { text: 'In Blender', items: [
        { text: 'Size, grip and fingers', link: '/guide/grip' },
        { text: 'Hand look', link: '/guide/hands' },
        { text: 'Parts and attachments', link: '/guide/parts' },
        { text: 'Animations', link: '/guide/animations' }
      ] },
      { text: 'In the engine', items: [
        { text: 'Unity', link: '/engines/unity' },
        { text: 'Recoil, sway and sounds', link: '/engines/tuning' },
        { text: 'Godot (experimental)', link: '/engines/godot' },
        { text: 'Three.js and TypeScript', link: '/engines/threejs' }
      ] },
      { text: 'Reference', items: [
        { text: 'Export files', link: '/reference/export' },
        { text: 'Command line', link: '/reference/cli' },
        { text: 'AI agents', link: '/reference/agents' },
        { text: 'Troubleshooting', link: '/reference/troubleshooting' }
      ] },
      { text: 'About', items: [
        { text: 'Roadmap', link: '/roadmap' },
        { text: 'Report a bug', link: '/report' },
        { text: 'Licences and contact', link: '/credits' },
        { text: 'Changelog', link: '/changelog' }
      ] }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/SkriptyRobert/fps-forge-kit-docs' }],
    footer: {
      message: 'Demo weapons: CC BY 4.0, <a href="/fps-forge-kit-docs/play/CREDITS.md">authors</a>, not included in the kit. <a href="/fps-forge-kit-docs/report">Report a bug</a>',
      copyright: 'FPS Forge Kit · GPL-3.0 add-on, MIT engine scripts, royalty-free hands · <a href="mailto:robert.pesout@gmail.com">robert.pesout@gmail.com</a>'
    }
  }
})

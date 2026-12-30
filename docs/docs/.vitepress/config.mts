import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Virelo',
  description: 'Virelo — a modern, responsive Halo blog theme.',
  base: '/halo-theme-virelo/',
  themeConfig: {
    search: {
      provider: 'local'
    },
    nav: [
      { text: '首页', link: '/' },
      { text: 'GitHub', link: 'https://github.com/oceansuc/halo-theme-virelo' }
    ],
    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: '主题介绍', link: '/guide/what-is-virelo' }
        ],
        collapsible: true,
        collapsed: false
      },
      {
        text: '功能',
        items: [
          { text: '自定义标签', link: '/theme-style/custom-labels' }
        ],
        collapsible: true,
        collapsed: false
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/oceansuc/halo-theme-virelo' }
    ],
    editLink: {
      pattern: 'https://github.com/oceansuc/halo-theme-virelo/edit/main/docs/docs/:path'
    },
    lastUpdated: true
  }
})

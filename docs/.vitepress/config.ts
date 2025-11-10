import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  title: 'ZX UI',
  description: '一个基于 Vue 3 的现代化 UI 组件库',
  vite: {
    resolve: {
      alias: {
        '@zx-ui/components': fileURLToPath(new URL('../../packages/components/src', import.meta.url))
      }
    }
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: '/components/button' },
      { text: '指南', link: '/guide/installation' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '安装', link: '/guide/installation' },
          { text: '快速开始', link: '/guide/quick-start' }
        ]
      },
      {
        text: '基础组件',
        items: [
          { text: 'Button 按钮', link: '/components/button' },
          { text: 'Input 输入框', link: '/components/input' },
          { text: 'InputOTP 验证码输入框', link: '/components/inputOTP' },
          { text: "AutoComplete 自动完成输入框", link: "/components/autoComplete" },
          { text: "Tooltip 文字提示", link: "/components/tooltip" }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2025'
    }
  },
  markdown: {
    lineNumbers: true
  }
})

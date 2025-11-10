import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ZxUI from '@zx-ui/components'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(ZxUI)
  }
} satisfies Theme

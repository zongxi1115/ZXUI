# 快速开始

本节将介绍如何在项目中使用 ZX UI。

## 完整引入

如果你对打包后的文件大小不是很在乎,那么使用完整导入会更方便。

```typescript
// main.ts
import { createApp } from 'vue'
import ZxUI from '@zx-ui/components'
import '@zx-ui/components/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(ZxUI)
app.mount('#app')
```

## 按需引入

ZX UI 支持基于 ES modules 的 tree shaking,只需正常引入即可。

```vue
<template>
  <zx-button type="primary">按钮</zx-button>
</template>

<script setup lang="ts">
import { Button } from '@zx-ui/components'
import '@zx-ui/components/style.css'
</script>
```

## 手动引入

你也可以手动引入需要的组件:

```typescript
// main.ts
import { createApp } from 'vue'
import { Button } from '@zx-ui/components'
import '@zx-ui/components/style.css'
import App from './App.vue'

const app = createApp(App)
app.component('ZxButton', Button)
app.mount('#app')
```

## 全局配置

在使用 `app.use()` 注册组件库时,可以传入一个全局配置对象:

```typescript
import { createApp } from 'vue'
import ZxUI from '@zx-ui/components'

const app = createApp(App)

app.use(ZxUI, {
  // 全局配置项
})
```

## 开始使用

现在你可以启动项目了。接下来请查看 [Button 组件](/components/button) 了解组件的具体用法。

## TypeScript 支持

ZX UI 使用 TypeScript 编写,提供了完整的类型定义文件。

```vue
<script setup lang="ts">
import { Button } from '@zx-ui/components'
import type { ButtonProps } from '@zx-ui/components'

const buttonProps: ButtonProps = {
  type: 'primary',
  size: 'large'
}
</script>
```

## Volar 支持

如果你使用 Volar,可以在 `tsconfig.json` 中配置以获得组件属性提示:

```json
{
  "compilerOptions": {
    "types": ["@zx-ui/components/global"]
  }
}
```

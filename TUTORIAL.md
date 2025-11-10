# ZX UI 组件库完整教程

## 🎉 项目介绍

ZX UI 是一个基于 Vue 3 + TypeScript + Vite 构建的现代化 UI 组件库,采用 Monorepo 架构管理。

### ✨ 特性

- 🚀 **Vue 3** - 使用 Composition API
- 💪 **TypeScript** - 完整的类型支持
- ⚡️ **Vite** - 极速开发体验
- 📦 **Monorepo** - pnpm workspace 管理
- 📖 **VitePress** - 精美的文档网站
- 🎨 **现代化设计** - 简洁美观的 UI

---

## 📦 第一步:安装依赖

在项目根目录执行:

```bash
pnpm install
```

这将安装所有 workspace 包的依赖。

---

## 🚀 第二步:运行项目

### 方式 1: 使用脚本 (推荐)

```bash
.\dev.ps1
```

然后选择对应的操作。

### 方式 2: 直接运行命令

#### 开发文档网站

```bash
pnpm dev:docs
```

访问: http://localhost:5173

#### 开发示例项目

```bash
pnpm dev:example
```

访问: http://localhost:3000

---

## 🔍 项目结构详解

### 1️⃣ 根目录

```
zx-ui/
├── package.json              # 根配置,定义 scripts
├── pnpm-workspace.yaml       # pnpm workspace 配置
├── README.md                 # 项目说明
├── USAGE.md                  # 使用指南
├── TUTORIAL.md              # 本教程
└── dev.ps1                   # 开发脚本
```

### 2️⃣ 组件库 (`packages/components/`)

```
packages/components/
├── src/
│   ├── button/               # Button 组件
│   │   ├── Button.vue        # 组件实现
│   │   ├── types.ts          # TypeScript 类型定义
│   │   └── index.ts          # 组件导出
│   └── index.ts              # 库总入口
├── package.json              # 包配置
├── vite.config.ts            # Vite 构建配置
└── tsconfig.json             # TypeScript 配置
```

**核心文件说明:**

- **Button.vue**: 组件实现,包含模板、逻辑和样式
- **types.ts**: 定义组件的 Props 和 Emits 类型
- **index.ts**: 导出组件并提供 install 方法

### 3️⃣ 示例项目 (`examples/basic/`)

```
examples/basic/
├── src/
│   ├── App.vue               # 示例应用
│   ├── main.ts               # 入口文件
│   └── components.d.ts       # 组件类型声明
├── index.html                # HTML 模板
├── package.json              # 包配置
└── vite.config.ts            # Vite 配置
```

### 4️⃣ 文档网站 (`docs/`)

```
docs/
├── .vitepress/
│   ├── config.ts             # VitePress 配置
│   └── theme/
│       ├── index.ts          # 主题配置
│       └── custom.css        # 自定义样式
├── guide/
│   ├── installation.md       # 安装指南
│   └── quick-start.md        # 快速开始
├── components/
│   └── button.md             # Button 组件文档
└── index.md                  # 首页
```

---

## 🎯 组件开发流程

### Step 1: 创建组件文件

在 `packages/components/src/` 创建组件目录,例如 `input/`:

```
packages/components/src/input/
├── Input.vue      # 组件实现
├── types.ts       # 类型定义
└── index.ts       # 导出
```

### Step 2: 编写组件

**Input.vue**:

```vue
<template>
  <input 
    :class="inputClass" 
    :type="type"
    :value="modelValue"
    @input="handleInput"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { InputProps, InputEmits } from './types'

defineOptions({
  name: 'ZxInput'
})

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text'
})

const emit = defineEmits<InputEmits>()

const inputClass = computed(() => ['zx-input'])

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<style scoped>
.zx-input {
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}
</style>
```

**types.ts**:

```typescript
export interface InputProps {
  modelValue?: string
  type?: string
}

export interface InputEmits {
  (e: 'update:modelValue', value: string): void
}
```

**index.ts**:

```typescript
import Input from './Input.vue'
import type { App } from 'vue'

Input.install = (app: App) => {
  app.component(Input.name!, Input)
}

export default Input
export * from './types'
```

### Step 3: 在主入口导出

编辑 `packages/components/src/index.ts`:

```typescript
import Button from './button'
import Input from './input'  // 新增

const components = [Button, Input]  // 添加到列表

// ...

export { Button, Input }  // 导出
export * from './input/types'  // 导出类型
```

### Step 4: 编写文档

创建 `docs/components/input.md`:

```markdown
# Input 输入框

通过鼠标或键盘输入字符。

## 基础用法

<div class="demo-block">
  <zx-input v-model="value" placeholder="请输入" />
</div>

\`\`\`vue
<template>
  <zx-input v-model="value" placeholder="请输入" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>
\`\`\`
```

### Step 5: 更新文档配置

编辑 `docs/.vitepress/config.ts`,在 sidebar 中添加:

```typescript
{
  text: '基础组件',
  items: [
    { text: 'Button 按钮', link: '/components/button' },
    { text: 'Input 输入框', link: '/components/input' }  // 新增
  ]
}
```

---

## 🔨 构建和发布

### 构建组件库

```bash
pnpm build:components
```

构建产物在 `packages/components/dist/`:

```
dist/
├── index.mjs         # ES Module
├── index.cjs         # CommonJS
├── index.d.ts        # 类型声明
└── style.css         # 样式
```

### 构建文档

```bash
pnpm build:docs
```

构建产物在 `docs/.vitepress/dist/`。

### 发布到 npm

1. 修改 `packages/components/package.json` 中的 name 和 version
2. 登录 npm: `npm login`
3. 发布: `cd packages/components && npm publish`

---

## 💡 使用组件库

### 在新项目中使用

1. 安装:

```bash
npm install @zx-ui/components
```

2. 完整引入:

```typescript
// main.ts
import { createApp } from 'vue'
import ZxUI from '@zx-ui/components'
import '@zx-ui/components/style.css'

const app = createApp(App)
app.use(ZxUI)
app.mount('#app')
```

3. 使用组件:

```vue
<template>
  <zx-button type="primary">按钮</zx-button>
</template>
```

### 按需引入

```vue
<template>
  <zx-button type="primary">按钮</zx-button>
</template>

<script setup lang="ts">
import { Button } from '@zx-ui/components'
import '@zx-ui/components/style.css'
</script>
```

---

## 🎨 自定义主题

在 `packages/components/src/button/Button.vue` 中修改 CSS 变量:

```css
:root {
  --zx-color-primary: #409eff;
  --zx-color-success: #67c23a;
  --zx-color-warning: #e6a23c;
  --zx-color-danger: #f56c6c;
}
```

---

## 📚 学习资源

- [Vue 3 文档](https://cn.vuejs.org/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [Vite 文档](https://cn.vitejs.dev/)
- [VitePress 文档](https://vitepress.dev/)
- [pnpm 文档](https://pnpm.io/zh/)

---

## ❓ 常见问题

### Q1: 如何添加图标?

可以集成 `@iconify/vue` 或其他图标库:

```bash
cd packages/components
pnpm add @iconify/vue
```

### Q2: 如何支持暗黑模式?

在 VitePress 文档中,暗黑模式已内置支持。组件需要适配 CSS 变量。

### Q3: 如何测试组件?

可以添加 Vitest 进行单元测试:

```bash
pnpm add -D vitest @vue/test-utils
```

---

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

---

## 📄 许可证

MIT License

---

## 🎊 开始你的组件库之旅!

现在你已经掌握了:

✅ Monorepo 项目结构  
✅ 组件开发流程  
✅ TypeScript 类型定义  
✅ Vite 构建配置  
✅ VitePress 文档编写  
✅ 组件库发布流程  

祝你构建出优秀的 UI 组件库! 🚀

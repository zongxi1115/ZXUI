# ZX UI 组件库使用指南

## 📦 安装依赖

在项目根目录执行:

```bash
pnpm install
```

## 🚀 开发

### 1. 开发文档网站

```bash
pnpm dev:docs
```

访问 http://localhost:5173 查看文档

### 2. 开发示例项目

```bash
pnpm dev:example
```

访问 http://localhost:3000 查看示例

## 🔨 构建

### 构建组件库

```bash
pnpm build:components
```

### 构建文档

```bash
pnpm build:docs
```

## 📁 项目结构

```
zx-ui/
├── packages/
│   └── components/              # 组件库核心包
│       ├── src/
│       │   ├── button/          # Button 组件
│       │   │   ├── Button.vue   # 组件实现
│       │   │   ├── types.ts     # 类型定义
│       │   │   └── index.ts     # 导出
│       │   └── index.ts         # 总入口
│       ├── package.json
│       ├── vite.config.ts
│       └── tsconfig.json
├── examples/
│   └── basic/                   # 使用示例
│       ├── src/
│       │   ├── App.vue          # 示例应用
│       │   └── main.ts
│       ├── index.html
│       └── package.json
├── docs/                        # VitePress 文档
│   ├── .vitepress/
│   │   ├── config.ts            # 配置
│   │   └── theme/               # 主题
│   ├── guide/                   # 指南
│   │   ├── installation.md
│   │   └── quick-start.md
│   ├── components/              # 组件文档
│   │   └── button.md
│   └── index.md                 # 首页
├── package.json                 # 根 package.json
├── pnpm-workspace.yaml          # workspace 配置
└── README.md
```

## 🎯 快速开始

### 在你的项目中使用

1. 安装组件库:

```bash
pnpm add @zx-ui/components
```

2. 在 `main.ts` 中引入:

```typescript
import { createApp } from 'vue'
import ZxUI from '@zx-ui/components'
import '@zx-ui/components/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(ZxUI)
app.mount('#app')
```

3. 在组件中使用:

```vue
<template>
  <div>
    <zx-button type="primary">主要按钮</zx-button>
    <zx-button type="success">成功按钮</zx-button>
  </div>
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

## 📝 添加新组件

1. 在 `packages/components/src/` 创建组件目录
2. 创建组件文件 (`ComponentName.vue`)
3. 创建类型定义 (`types.ts`)
4. 创建导出文件 (`index.ts`)
5. 在 `packages/components/src/index.ts` 中导出
6. 在 `docs/components/` 添加文档

## 🔧 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的超集
- **Vite** - 下一代前端构建工具
- **pnpm** - 快速、节省磁盘空间的包管理器
- **VitePress** - 基于 Vite 的静态站点生成器

## 📄 许可证

MIT

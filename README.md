# ZX UI

一个基于 Vue 3 + TypeScript + Vite 构建的现代化 UI 组件库。

## 特性

- 🚀 基于 Vue 3 Composition API
- 💪 使用 TypeScript 开发
- ⚡️ Vite 构建工具
- 📦 Monorepo 架构管理
- 📖 VitePress 文档站点

## 快速开始

### 安装

```bash
pnpm install
```

### 开发

```bash
# 开发文档站点
pnpm dev:docs

# 开发示例项目
pnpm dev:example
```

### 构建

```bash
# 构建组件库
pnpm build:components

# 构建文档
pnpm build:docs
```

## 项目结构

```
zx-ui/
├── packages/
│   └── components/          # 组件库核心包
├── examples/
│   └── basic/              # 使用示例
├── docs/                   # 文档站点
└── pnpm-workspace.yaml     # pnpm workspace 配置
```

## 许可证

MIT

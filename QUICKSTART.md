# 🚀 ZX UI 快速开始指南

## ✅ 已完成!项目已成功搭建

恭喜!你的 Vue3 UI 组件库已经完全搭建好了!

---

## 📋 第一步:确认安装

依赖已安装完成 ✓

---

## 🎯 第二步:立即运行

### 方式 1: 查看文档网站 (推荐)

文档网站已启动!访问:

```
http://localhost:5173
```

你将看到:
- 📖 完整的组件文档
- 🎨 实时预览效果
- 💡 使用示例代码

### 方式 2: 查看示例项目

打开新终端,运行:

```bash
pnpm dev:example
```

访问: http://localhost:3000

---

## 🎨 当前可用组件

### ✅ Button 按钮

支持的特性:
- 5 种类型: default, primary, success, warning, danger
- 3 种尺寸: large, medium, small  
- 朴素按钮 (plain)
- 圆角按钮 (round)
- 禁用状态
- 点击事件

**使用示例:**

```vue
<template>
  <zx-button type="primary">主要按钮</zx-button>
  <zx-button type="success" size="large">大型成功按钮</zx-button>
  <zx-button type="danger" round>圆角危险按钮</zx-button>
</template>
```

---

## 📁 项目结构

```
zx-ui/
├── packages/components/    # 组件库源码 ⭐
│   └── src/
│       ├── button/        # Button 组件
│       └── index.ts       # 导出入口
├── examples/basic/        # 使用示例
├── docs/                  # VitePress 文档 ⭐
└── pnpm-workspace.yaml    # Monorepo 配置
```

---

## 🔧 开发命令

| 命令 | 说明 |
|------|------|
| `pnpm dev:docs` | 启动文档网站 (已运行) |
| `pnpm dev:example` | 启动示例项目 |
| `pnpm build:components` | 构建组件库 |
| `pnpm build:docs` | 构建文档站点 |

---

## 📖 下一步

### 1. 查看文档
打开浏览器访问 http://localhost:5173,查看:
- 安装指南
- 快速开始
- Button 组件完整文档

### 2. 添加新组件
参考 `TUTORIAL.md` 学习如何添加新组件,例如:
- Input 输入框
- Select 选择器  
- Dialog 对话框
- Table 表格

### 3. 自定义样式
编辑 `packages/components/src/button/Button.vue` 修改:
- 颜色主题
- 尺寸大小
- 动画效果

### 4. 发布组件库
完善组件后,可以发布到 npm:

```bash
# 构建
pnpm build:components

# 发布
cd packages/components
npm publish
```

---

## 🆘 常见问题

### Q: 修改组件后没生效?
A: 文档和示例使用热更新,保存后会自动刷新。

### Q: 如何停止服务?
A: 在终端按 `Ctrl + C`

### Q: 如何同时运行文档和示例?
A: 打开两个终端窗口分别运行

---

## 📚 文档资源

- `README.md` - 项目概述
- `USAGE.md` - 完整使用指南  
- `TUTORIAL.md` - 开发教程
- `QUICKSTART.md` - 本文件

---

## 🎊 开始探索吧!

现在访问 http://localhost:5173 体验你的组件库!

有任何问题随时查看文档或询问我! 🚀

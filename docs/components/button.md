# Button 按钮

常用的操作按钮。

## 基础用法

使用 `type`、`plain` 和 `round` 来定义按钮的样式。

<div class="demo-block">
  <div class="demo-row">
    <zx-button>默认按钮</zx-button>
    <zx-button type="primary">主要按钮</zx-button>
    <zx-button type="success">成功按钮</zx-button>
    <zx-button type="warning">警告按钮</zx-button>
    <zx-button type="danger">危险按钮</zx-button>
    <zx-button type="link">看起来像链接的按钮</zx-button>
  </div>
</div>

```vue
<template>
  <zx-button>默认按钮</zx-button>
  <zx-button type="primary">主要按钮</zx-button>
  <zx-button type="success">成功按钮</zx-button>
  <zx-button type="warning">警告按钮</zx-button>
  <zx-button type="danger">危险按钮</zx-button>
  <zx-button type="link">看起来像链接的按钮</zx-button>
</template>
```

## 朴素按钮

使用 `plain` 属性来创建朴素按钮。

<div class="demo-block">
  <div class="demo-row">
    <zx-button plain>默认按钮</zx-button>
    <zx-button type="primary" plain>主要按钮</zx-button>
    <zx-button type="success" plain>成功按钮</zx-button>
    <zx-button type="warning" plain>警告按钮</zx-button>
    <zx-button type="danger" plain>危险按钮</zx-button>
  </div>
</div>

```vue
<template>
  <zx-button plain>默认按钮</zx-button>
  <zx-button type="primary" plain>主要按钮</zx-button>
  <zx-button type="success" plain>成功按钮</zx-button>
  <zx-button type="warning" plain>警告按钮</zx-button>
  <zx-button type="danger" plain>危险按钮</zx-button>
</template>
```

## 圆角按钮

使用 `round` 属性来创建圆角按钮。

<div class="demo-block">
  <div class="demo-row">
    <zx-button round>默认按钮</zx-button>
    <zx-button type="primary" round>主要按钮</zx-button>
    <zx-button type="success" round>成功按钮</zx-button>
    <zx-button type="warning" round>警告按钮</zx-button>
    <zx-button type="danger" round>危险按钮</zx-button>
  </div>
</div>

```vue
<template>
  <zx-button round>默认按钮</zx-button>
  <zx-button type="primary" round>主要按钮</zx-button>
  <zx-button type="success" round>成功按钮</zx-button>
  <zx-button type="warning" round>警告按钮</zx-button>
  <zx-button type="danger" round>危险按钮</zx-button>
</template>
```

## 禁用状态

使用 `disabled` 属性来定义按钮是否被禁用。

<div class="demo-block">
  <div class="demo-row">
    <zx-button disabled>默认按钮</zx-button>
    <zx-button type="primary" disabled>主要按钮</zx-button>
    <zx-button type="success" disabled>成功按钮</zx-button>
    <zx-button type="warning" disabled>警告按钮</zx-button>
    <zx-button type="danger" disabled>危险按钮</zx-button>
  </div>
</div>

```vue
<template>
  <zx-button disabled>默认按钮</zx-button>
  <zx-button type="primary" disabled>主要按钮</zx-button>
  <zx-button type="success" disabled>成功按钮</zx-button>
  <zx-button type="warning" disabled>警告按钮</zx-button>
  <zx-button type="danger" disabled>危险按钮</zx-button>
</template>
```

## 不同尺寸

Button 组件提供除了默认值以外的三种尺寸,可以在不同场景下选择合适的按钮尺寸。

<div class="demo-block">
  <div class="demo-row">
    <zx-button size="large">大型按钮</zx-button>
    <zx-button>默认按钮</zx-button>
    <zx-button size="small">小型按钮</zx-button>
  </div>
  <div class="demo-row">
    <zx-button type="primary" size="large">大型按钮</zx-button>
    <zx-button type="primary">默认按钮</zx-button>
    <zx-button type="primary" size="small">小型按钮</zx-button>
  </div>
</div>

```vue
<template>
  <zx-button size="large">大型按钮</zx-button>
  <zx-button>默认按钮</zx-button>
  <zx-button size="small">小型按钮</zx-button>
</template>
```

## 点击事件

按钮支持 `click` 事件。

<div class="demo-block">
  <div class="demo-row">
    <zx-button type="primary" @click="handleClick">点击我</zx-button>
  </div>
</div>

```vue
<template>
  <zx-button type="primary" @click="handleClick">点击我</zx-button>
</template>

<script setup lang="ts">
const handleClick = (event: MouseEvent) => {
  console.log('按钮被点击了!', event)
}
</script>
```

## API

### 属性

| 属性名      | 说明           | 类型                                                          | 默认值    |
| ----------- | -------------- | ------------------------------------------------------------- | --------- |
| type        | 按钮类型       | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `default` |
| size        | 按钮尺寸       | `'large' \| 'medium' \| 'small'`                              | `medium`  |
| plain       | 是否朴素按钮   | `boolean`                                                     | `false`   |
| round       | 是否圆角按钮   | `boolean`                                                     | `false`   |
| disabled    | 是否禁用       | `boolean`                                                     | `false`   |
| native-type | 原生 type 属性 | `'button' \| 'submit' \| 'reset'`                             | `button`  |

### 事件

| 事件名 | 说明           | 类型                         |
| ------ | -------------- | ---------------------------- |
| click  | 点击按钮时触发 | `(event: MouseEvent) => void` |

### 插槽

| 插槽名  | 说明           |
| ------- | -------------- |
| default | 按钮内容       |

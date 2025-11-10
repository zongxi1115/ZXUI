<template>
  <div class="demo-container">
    <h1>ZX UI 组件库示例</h1>

    <section class="section">
      <h2>基础按钮</h2>
      <div class="demo-row">
        <zx-button>默认按钮</zx-button>
        <zx-button type="primary">主要按钮</zx-button>
        <zx-button type="success">成功按钮</zx-button>
        <zx-button type="warning">警告按钮</zx-button>
        <zx-button type="danger">危险按钮</zx-button>
      </div>
    </section>

    <section class="section">
      <h2>朴素按钮</h2>
      <div class="demo-row">
        <zx-button plain>默认按钮</zx-button>
        <zx-button type="primary" plain>主要按钮</zx-button>
        <zx-button type="success" plain>成功按钮</zx-button>
        <zx-button type="warning" plain>警告按钮</zx-button>
        <zx-button type="danger" plain>危险按钮</zx-button>
      </div>
    </section>

    <section class="section">
      <h2>圆角按钮</h2>
      <div class="demo-row">
        <zx-button round>默认按钮</zx-button>
        <zx-button type="primary" round>主要按钮</zx-button>
        <zx-button type="success" round>成功按钮</zx-button>
        <zx-button type="warning" round>警告按钮</zx-button>
        <zx-button type="danger" round>危险按钮</zx-button>
      </div>
    </section>

    <section class="section">
      <h2>禁用状态</h2>
      <div class="demo-row">
        <zx-button disabled>默认按钮</zx-button>
        <zx-button type="primary" disabled>主要按钮</zx-button>
        <zx-button type="success" disabled>成功按钮</zx-button>
        <zx-button type="warning" disabled>警告按钮</zx-button>
        <zx-button type="danger" disabled>危险按钮</zx-button>
      </div>
    </section>

    <section class="section">
      <h2>不同尺寸</h2>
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
    </section>

    <section class="section">
      <h2>点击事件</h2>
      <div class="demo-row">
        <zx-button type="primary" @click="handleClick">点击我</zx-button>
        <p v-if="clickCount > 0">点击次数: {{ clickCount }}</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const clickCount = ref(0)

const handleClick = () => {
  clickCount.value++
  console.log('按钮被点击了!', clickCount.value)
}
</script>

<style scoped>
.demo-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

h1 {
  font-size: 32px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 40px;
  text-align: center;
}

.section {
  margin-bottom: 40px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
}

h2 {
  font-size: 20px;
  font-weight: 500;
  color: #34495e;
  margin-bottom: 20px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
}

p {
  margin: 10px 0 0;
  color: #606266;
  font-size: 14px;
}
</style>

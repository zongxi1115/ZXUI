# InputOTP 验证码输入框

用于输入验证码的输入框组件，现在时代手机号唯一能用的到的功能。

## 基础用法


<ZxInputOTP v-model="otpValue" :length="6" />
输入框值：{{otpValue}}




```vue
<template>
  <zx-input-otp v-model="otpValue" :length="6" @complete="onComplete" />
</template>
```





  <ZxInputOTP v-model="otpValue2" :length="4" validate="alphanumeric" />
  <p>输入框值：{{otpValue2}}</p>



```vue
<template>
  <zx-input-otp v-model="otpValue" :length="4" validate="alphanumeric" />
</template>
```




<!-- 统一script -->
<script setup>
import { ref } from 'vue'
const otpValue = ref('')
const otpValue2 = ref('')
</script>


## API

### 基本属性

| 属性      | 说明         | 类型     | 默认值 |
| --------- | ------------ | -------- | ------ |
| length    | 验证码位数   | number   | 6      |
| v-model | 验证码内容       | string   | ''     |
| validate  | 自定义校验函数 | (code: string) => boolean \| Promise&lt;boolean&gt;\| 'numeric' \| 'alphabet' \| 'alphanumeric' | 'numeric'     |
### 事件
| 事件名    | 说明               | 回调参数         |
| --------- | ------------------ | ---------------- |
| focus     | 当输入框获得焦点时触发 | `(currentPos: number,e: Event) => void` |
| blur      | 当输入框失去焦点时触发 | `(currentPos: number,e: Event) => void` |
| complete  | 当验证码输入完成时触发 | `(value: string) => void` |


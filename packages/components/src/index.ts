import type { App, Plugin } from 'vue'
import Button from './button'
import './styles/index.scss'
import Input from './input'
import InputOTP from './input_otp'

// 所有组件列表
const components = [Button, Input, InputOTP]

// 全局安装方法
const install = (app: App): void => {
    components.forEach((component) => {
        app.component(component.name!, component)
    })
}

// 导出插件对象
const ZxUI: Plugin = {
    install
}

// 导出组件
export { Button, Input, InputOTP }

// 导出类型
export * from './button/types'
export * from './input/types'
export * from './input_otp/types'

// 默认导出插件
export default ZxUI

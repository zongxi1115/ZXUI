import InputOTP from './InputOTP.vue'
import type { App } from 'vue'

InputOTP.install = (app: App) => {
  app.component(InputOTP.name!, InputOTP)
}

export default InputOTP
export * from './types'

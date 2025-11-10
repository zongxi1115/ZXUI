import { createApp } from 'vue'
import ZxUI from '@zx-ui/components'
import App from './App.vue'

const app = createApp(App)
app.use(ZxUI)
app.mount('#app')

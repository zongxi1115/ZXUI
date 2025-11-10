import AutoComplete from './Autocomplete.vue'
import type { App } from 'vue'

AutoComplete.install = (app: App) => {
  app.component(AutoComplete.name!, AutoComplete)
}

export default AutoComplete
export * from './types'

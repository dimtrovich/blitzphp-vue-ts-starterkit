import './assets/css/main.css'
import './assets/js/main.ts'

import { createApp } from 'vue'

import App from './App.vue'
import initPlugin from './plugins/index.js'

initPlugin(createApp(App)).mount('#app')

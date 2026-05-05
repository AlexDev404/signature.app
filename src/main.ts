import router from '@/router'
import { createApp } from 'vue'
import AppRoot from './App.vue'
import './style.css'

const app = createApp(AppRoot)
app.use(router)
app.mount('#app')

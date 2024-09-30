import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from "pinia";
// import { store } from "@/vuex/main";

const app = createApp(App)

// app.use(store)

app.use(createPinia())
app.use(router)

app.mount('#app')

// import { createApp } from 'vue'
// import { createPinia } from 'pinia'
// import 'bootstrap/dist/css/bootstrap.min.css'
// import 'bootstrap'
//
// import App from './App.vue'
// import router from './router'
// import '../src/services/firebase.js'
//
// const app = createApp(App)
//
// app.use(createPinia())
// app.use(router)
//
// app.mount('#app')


import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import '../src/services/firebase.js'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

import '../src/services/firebase.js'
import { onAuthStateChanged } from 'firebase/auth'
import { useUserStore } from './stores/userStore'
import {auth} from "@/services/firebase.js";

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.mount('#app')

// 🔥 Слушач за auth state
onAuthStateChanged(auth, async (firebaseUser) => {
  const userStore = useUserStore(pinia) // го предаваме pinia instance
  await userStore.setUser(firebaseUser)
})

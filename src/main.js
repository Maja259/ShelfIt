

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { auth } from './services/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { useUserStore } from './stores/userStore'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

const userStore = useUserStore()
onAuthStateChanged(auth, (firebaseUser) => {
  if (firebaseUser) {
    userStore.setUser(firebaseUser)
  } else {
    userStore.logout()
  }
})

app.mount('#app')




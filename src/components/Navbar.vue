<template>
  <nav class="navbar navbar-expand-lg" :class="navbarClasses">
    <div class="container">
      <router-link class="navbar-brand" to="/">BookApp</router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>

          <li class="nav-item">
            <router-link
              class="nav-link"
              :to="isLoggedIn ? '/wishlist' : '/login'"
            >
              Wishlist
            </router-link>
          </li>

          <li class="nav-item">
            <router-link
              class="nav-link"
              :to="isLoggedIn ? '/profile' : '/login'"
            >
              Profile
            </router-link>
          </li>

          <li class="nav-item" v-if="isLoggedIn">
            <button class="btn btn-outline-light ms-2" @click="handleLogout">Logout</button>
          </li>

          <template v-else>
            <li class="nav-item">
              <router-link class="nav-link" to="/login">Login</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/register">Register</router-link>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useUserStore } from '../stores/userStore'
import { auth } from '../services/firebase'
import { onAuthStateChanged } from 'firebase/auth'

export default {
  setup() {
    const userStore = useUserStore()

    // Проверка дали корисникот е најавен
    const isLoggedIn = computed(() => !!userStore.user)

    // Следење на Firebase Auth state
    onMounted(() => {
      onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          userStore.setUser(firebaseUser)
        } else {
          userStore.logout()
        }
      })
    })

    const handleLogout = async () => {
      await auth.signOut()
      userStore.logout()
    }

    // За да можеш да имаш custom темни/кафеви класи
    const navbarClasses = 'navbar-dark' // можеш да смениш со bg-dark или custom класа

    return {
      isLoggedIn,
      handleLogout,
      navbarClasses
    }
  }
}
</script>

<style scoped>
/* Кафеави тонови за navbar */
.navbar {
  background-color: #6E473B; /* главна позадина */
}

.navbar-brand, .nav-link, .btn-outline-light {
  color: #E1D4C2 !important; /* светло кафеава боја за текст */
}

.nav-link:hover {
  color: #A78D78 !important; /* посветла кафеава за hover */
}
</style>

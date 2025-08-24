import { defineStore } from 'pinia'
import { auth } from '../services/firebase'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null
  }),
  actions: {
    async register(email, password) {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      this.user = user
    },
    async login(email, password) {
      const { user } = await signInWithEmailAndPassword(auth, email, password)
      this.user = user
    },
    async logout() {
      await signOut(auth)
      this.user = null
    }
  }
})

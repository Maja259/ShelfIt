import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)          // <-- најавен корисник
  const wishlist = ref([])
  const readBooks = ref([])

  // Actions
  const setUser = (u) => {
    user.value = u
  }

  const logout = () => {
    user.value = null
    wishlist.value = []
    readBooks.value = []
  }

  const addToWishlist = (book) => {
    if (!wishlist.value.find(b => b.id === book.id)) {
      wishlist.value.push(book)
    }
  }

  const addToRead = (book) => {
    if (!readBooks.value.find(b => b.id === book.id)) {
      readBooks.value.push({ ...book, rating: null, comment: '' })
    }
  }

  const rateBook = (bookId, rating, comment) => {
    const b = readBooks.value.find(b => b.id === bookId)
    if (b) {
      b.rating = rating
      b.comment = comment
    }
  }

  return {
    user,
    wishlist,
    readBooks,
    setUser,
    logout,
    addToWishlist,
    addToRead,
    rateBook
  }
})

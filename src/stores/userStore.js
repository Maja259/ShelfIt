import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db, auth } from '../services/firebase'
import {
  doc,
  collection,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore'
import { updateProfile, updatePassword } from 'firebase/auth'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const wishlist = ref([])
  const readBooks = ref([])

  const getUserDocRef = (uid) => doc(db, 'users', uid)
  const getWishlistRef = (uid) => collection(db, 'users', uid, 'wishlist')
  const getReadBooksRef = (uid) => collection(db, 'users', uid, 'readBooks')

  const setUser = async (firebaseUser) => {
    if (firebaseUser) {
      user.value = {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || firebaseUser.email
      }

      const wishlistCol = getWishlistRef(firebaseUser.uid)
      onSnapshot(wishlistCol, (snapshot) => {
        wishlist.value = snapshot.docs.map(doc => doc.data())
      })

      const readCol = getReadBooksRef(firebaseUser.uid)
      onSnapshot(readCol, (snapshot) => {
        readBooks.value = snapshot.docs.map(doc => doc.data())
      })
    } else {
      user.value = null
      wishlist.value = []
      readBooks.value = []
    }
  }

  const logout = () => {
    user.value = null
    wishlist.value = []
    readBooks.value = []
  }


  const addToWishlist = async (book) => {
    if (!user.value) return
    if (wishlist.value.find(b => b.id === book.id)) return

    wishlist.value.push(book)
    const docRef = doc(getWishlistRef(user.value.uid), book.id)
    await setDoc(docRef, book)
  }

  const removeFromWishlist = async (bookId) => {
    if (!user.value) return
    wishlist.value = wishlist.value.filter(b => b.id !== bookId)
    const docRef = doc(getWishlistRef(user.value.uid), bookId)
    await deleteDoc(docRef)
  }

  const addToRead = async (book) => {
    if (!user.value) return
    if (readBooks.value.find(b => b.id === book.id)) return

    readBooks.value.push({ ...book, rating: null, comment: '' })
    const docRef = doc(getReadBooksRef(user.value.uid), book.id)
    await setDoc(docRef, { ...book, rating: null, comment: '' })

    await removeFromWishlist(book.id)
  }

  const rateBook = async (bookId, rating, comment) => {
    if (!user.value) return
    const book = readBooks.value.find(b => b.id === bookId)
    if (!book) return

    book.rating = rating
    book.comment = comment

    const docRef = doc(getReadBooksRef(user.value.uid), bookId)
    await setDoc(docRef, book)
  }


  const updateUserProfile = async (updates) => {
    if (!user.value) return
    await updateProfile(auth.currentUser, updates)
    user.value.displayName = updates.displayName || user.value.displayName
  }

  const updateUserPassword = async (newPassword) => {
    if (!auth.currentUser) return
    try {
      await updatePassword(auth.currentUser, newPassword)
      alert('Password updated successfully!')
    } catch (error) {
      console.error(error)
      alert('Error updating password: ' + error.message)
    }
  }

  return {
    user,
    wishlist,
    readBooks,
    setUser,
    logout,
    addToWishlist,
    removeFromWishlist,
    addToRead,
    rateBook,
    updateUserProfile,
    updateUserPassword
  }
})

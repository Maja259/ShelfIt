import { db } from './firebase'
import { collection, doc, setDoc, getDocs, deleteDoc } from 'firebase/firestore'

export const getWishlist = async (userId) => {
  const colRef = collection(db, 'users', userId, 'wishlist')
  const snapshot = await getDocs(colRef)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export const addBookToWishlist = async (userId, book) => {
  const docRef = doc(db, 'users', userId, 'wishlist', book.id)
  await setDoc(docRef, {
    title: book.title,
    author: book.author
  })
}

export const removeBookFromWishlist = async (userId, bookId) => {
  const docRef = doc(db, 'users', userId, 'wishlist', bookId)
  await deleteDoc(docRef)
}

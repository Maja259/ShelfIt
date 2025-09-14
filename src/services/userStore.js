import { doc, updateDoc } from 'firebase/firestore'
import {auth, db} from './firebase.js'
import {updatePassword} from "firebase/auth";
import {retarget} from "jsdom/lib/jsdom/living/helpers/shadow-dom.js";

export const updateUserProfile = async (uid, data) => {
  const userRef = doc(db, 'users', uid)
  await updateDoc(userRef, data)
}

export const updateUserPassword = async (newPassword) => {
  if (!auth.currentUser) return
  try {
    await updatePassword(auth.currentUser, newPassword)
    alert('Password updated successfully!')
  } catch (error) {
    console.error(error)
    alert('Error updating password: ' + error.message)
  }
}

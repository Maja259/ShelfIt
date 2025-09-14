<template>
  <div class="container mt-4">

    <!-- Update Profile -->
    <div class="card mb-4 p-3 profile-card">
      <h4>Update Profile</h4>

      <!-- Display Name -->
      <div class="mb-3">
        <label class="form-label">Display Name</label>
        <input v-model="displayName" class="form-control" />
      </div>

      <!-- New Password -->
      <div class="mb-3">
        <label class="form-label">New Password</label>
        <input v-model="newPassword" type="password" class="form-control" placeholder="Enter new password" />
      </div>

      <button class="btn btn-update" @click="updateProfile">Update Profile</button>
    </div>

    <!-- Wishlist -->
    <div class="mb-4">
      <h4>Your Wish List</h4>
      <div v-if="wishlist.length === 0">Your wish list is empty.</div>
      <div class="d-flex flex-column gap-3">
        <div v-for="book in wishlist" :key="book.id" class="card">
          <div class="card-body d-flex justify-content-between align-items-center">
            <div>
              <h5 class="card-title">{{ book.title }}</h5>
              <p class="card-text"><em>{{ book.author }}</em></p>
            </div>
            <div>
              <button class="btn btn-success btn-sm me-2" @click="openRatingModal(book)">
                Mark as Read
              </button>
              <button class="btn btn-danger btn-sm" @click="removeFromWishlist(book.id)">
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Read Books -->
    <div class="mb-4">
      <h4>Read Books</h4>
      <div v-if="readBooks.length === 0">You haven't marked any books as read yet.</div>
      <div class="d-flex flex-column gap-3">
        <div v-for="book in readBooks" :key="book.id" class="card hover-card">
          <div class="card-body">
            <h5 class="card-title">{{ book.title }}</h5>
            <p class="card-text"><em>{{ book.author }}</em></p>
            <div>
              <strong>Rating:</strong> <span>{{ book.rating }}/5</span>
            </div>
            <div>
              <strong>Comment:</strong>
              <p>{{ book.comment }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Rating Modal -->
    <div class="modal fade" id="ratingModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Rate "{{ currentBook?.title }}"</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <label class="form-label">Rating (1-5):</label>
            <select v-model="rating" class="form-select">
              <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
            </select>

            <label class="form-label mt-3">Comment:</label>
            <textarea v-model="comment" class="form-control" rows="3"></textarea>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="submitRating">Submit</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useUserStore } from '../stores/userStore'
import { collection, getDocs, setDoc, doc, serverTimestamp } from 'firebase/firestore'
import { db } from '../services/firebase'
import { updateUserProfile, updateUserPassword } from '../services/userStore.js'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'

export default {
  setup() {
    const userStore = useUserStore()
    const user = computed(() => userStore.user)
    const wishlist = computed(() => userStore.wishlist)
    const readBooks = ref([])

    const displayName = ref(user.value?.displayName || '')
    const newPassword = ref('')
    const currentBook = ref(null)
    const rating = ref(5)
    const comment = ref('')

    const fetchReadBooks = async () => {
      if (!user.value) return
      const snapshot = await getDocs(collection(db, 'users', user.value.uid, 'readBooks'))
      readBooks.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    }

    onMounted(() => {
      fetchReadBooks()
    })

    const updateProfileFunc = async () => {
      if (!user.value) return
      await updateUserProfile(user.value.uid, { displayName: displayName.value })
      userStore.setUser({ ...user.value, displayName: displayName.value })

      if (newPassword.value.trim() !== '') {
        await updateUserPassword(newPassword.value)
        alert('Password updated!')
        newPassword.value = ''
      }

      alert('Profile updated!')
    }

    const removeFromWishlist = async (bookId) => {
      await userStore.removeFromWishlist(bookId)
    }

    const openRatingModal = async (book) => {
      currentBook.value = book
      await nextTick()
      const modalEl = document.getElementById('ratingModal')
      const modal = new bootstrap.Modal(modalEl)
      modal.show()
    }

    const submitRating = async () => {
      if (!currentBook.value) return
      await setDoc(doc(db, 'users', user.value.uid, 'readBooks', currentBook.value.id), {
        ...currentBook.value,
        rating: rating.value,
        comment: comment.value,
        createdAt: serverTimestamp()
      })
      await removeFromWishlist(currentBook.value.id)
      currentBook.value = null
      rating.value = 5
      comment.value = ''
      const modalEl = document.getElementById('ratingModal')
      const modal = bootstrap.Modal.getInstance(modalEl)
      if (modal) modal.hide()
      fetchReadBooks()
    }

    return {
      user,
      wishlist,
      readBooks,
      displayName,
      newPassword,
      updateProfile: updateProfileFunc,
      removeFromWishlist,
      openRatingModal,
      submitRating,
      currentBook,
      rating,
      comment
    }
  }
}
</script>

<style scoped>
/* Profile Card */
.profile-card {
  background-color: #6E473B;
  color: #E1D4C2;
  border-radius: 10px;
  padding: 20px;
}

/* Inputs */
.form-control {
  border-radius: 5px;
  border: 1px solid #291C0E;
  background-color: #E1D4C2;
  color: #291C0E;
}

/* Buttons */
.btn-update {
  background-color: #E1D4C2;
  color: #291C0E;
  border: 1px solid #291C0E;
}

.btn-update:hover {
  background-color: #D9C4A9;
}

/* Wishlist & ReadBooks Cards */
.card {
  width: 100%;
  background-color: #E1D4C2;
  border-radius: 10px;
  transition: transform 0.2s;
}

/* Hover cards (except Mark as Read button) */
.hover-card:hover {
  transform: translateY(-3px);
}

/* Buttons in wishlist */
.btn-success {
  background-color: #6E473B;
  border: none;
  color: white;
}

.btn-success:hover {
  background-color: #291C0E;
}

.btn-danger {
  background-color: #7C0A02;
  border: none;
  color: white;
}

.btn-danger:hover {
  background-color: #5B0000;
}

/* Rating Modal */
.modal-content {
  background-color: #A78D78;
  color: #291C0E;
}

.form-select, textarea.form-control {
  border-radius: 5px;
  border: 1px solid #6E473B;
  background-color: #E1D4C2;
  color: #291C0E;
}
</style>

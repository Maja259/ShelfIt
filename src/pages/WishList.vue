<template>
  <div class="container mt-4">
    <h2>Your Wish List</h2>

    <div v-if="wishlist.length === 0" class="text-muted">
      Your wish list is empty.
    </div>

    <div class="d-flex flex-column gap-3 mt-3">
      <div
        v-for="book in wishlist"
        :key="book.id"
        class="card d-flex flex-row align-items-center p-3 wishlist-card"
      >
        <img
          :src="book.thumbnail || 'https://via.placeholder.com/80x120?text=No+Cover'"
          class="rounded me-3 wishlist-img"
        />
        <div class="flex-grow-1">
          <h5 class="card-title">{{ book.title }}</h5>
          <p class="card-text"><em>{{ book.author }}</em></p>
        </div>
        <div class="ms-auto d-flex gap-2">
          <button class="btn mark-read-btn btn-sm" @click="openRatingModal(book)">
            Mark as Read
          </button>
          <button class="btn remove-btn btn-sm" @click="remove(book.id)">
            Remove
          </button>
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
import { ref, computed, nextTick } from 'vue'
import { useUserStore } from '../stores/userStore'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../services/firebase'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'

export default {
  setup() {
    const userStore = useUserStore()
    const wishlist = computed(() => userStore.wishlist)

    const currentBook = ref(null)
    const rating = ref(5)
    const comment = ref('')

    const remove = (bookId) => {
      userStore.removeFromWishlist(bookId)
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
      await setDoc(doc(db, 'users', userStore.user.uid, 'readBooks', currentBook.value.id), {
        ...currentBook.value,
        rating: rating.value,
        comment: comment.value,
        createdAt: serverTimestamp()
      })
      userStore.removeFromWishlist(currentBook.value.id)
      currentBook.value = null
      rating.value = 5
      comment.value = ''
      const modalEl = document.getElementById('ratingModal')
      const modal = bootstrap.Modal.getInstance(modalEl)
      if (modal) modal.hide()
    }

    return {
      wishlist,
      remove,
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
.wishlist-card {
  width: 100%;
  background-color: #E1D4C2; /* светло кафеава */
  border-radius: 10px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.wishlist-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.wishlist-img {
  width: 80px;
  height: 120px;
  object-fit: cover;
}

.mark-read-btn {
  background-color: #A78D78; /* кафеаво од палетата */
  color: white;
}

.mark-read-btn:hover {
  background-color: #6E473B; /* потемно кафеаво на hover */
}

.remove-btn {
  background-color: #7C0A02; /* црвено-кафеава */
  color: white;
}

.remove-btn:hover {
  background-color: #B7410E; /* светло црвено-кафеава hover */
}
</style>

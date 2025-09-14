<template>
  <div class="container mt-4" v-if="book">
    <div class="row g-4">
      <!-- ================= BOOK COVER ================= -->
      <div class="col-md-4 d-flex justify-content-center">
        <img
          :src="book.thumbnail"
          alt="book cover"
          class="book-cover rounded shadow"
        />
      </div>

      <!-- ================= BOOK INFO ================= -->
      <div class="col-md-8">
        <h2 class="mb-3">{{ book.title || 'No title available' }}</h2>
        <p><strong>Author:</strong> {{ book.authors.length ? book.authors.join(', ') : 'Unknown' }}</p>
        <p><strong>Category:</strong> {{ book.categories.length ? book.categories.join(', ') : 'N/A' }}</p>
        <p><strong>Description:</strong> {{ book.description || 'No description available' }}</p>

        <!-- ================= BUTTONS ================= -->
        <div class="mt-4 d-flex flex-wrap gap-3">
          <button
            class="btn btn-wishlist"
            @click="handleAddToWishlist"
            :disabled="isInReadBooks"
          >
            Add to Wish List
          </button>

          <button
            class="btn btn-read"
            @click="handleAddToRead"
            :disabled="!isLoggedIn"
          >
            Mark as Read
          </button>
        </div>
      </div>
    </div>

    <!-- ================= RATING MODAL ================= -->
    <div class="modal fade" id="ratingModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Rate "{{ book.title }}"</h5>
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

    <!-- ================= REVIEWS ================= -->
    <div class="reviews-section mt-5 p-4 rounded">
      <h4 class="mb-3">Reviews ({{ reviews.length }})</h4>
      <div v-if="reviews.length === 0">No reviews yet.</div>
      <div v-else>
        <div
          v-for="r in reviews"
          :key="r.id"
          class="review-card p-3 mb-3 rounded"
        >
          <strong>Rating: {{ r.rating }}/5</strong>
          <p>{{ r.comment }}</p>
          <small class="text-muted">By user: {{ r.username }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { fetchBookById } from '../services/booksApi'
import { db } from '../services/firebase'
import { collection, query, where, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const userStore = useUserStore()

    const book = ref(null)
    const rating = ref(5)
    const comment = ref('')
    const reviews = ref([])

    const isLoggedIn = computed(() => !!userStore.user)
    const isInReadBooks = computed(() => {
      return userStore.readBooks.some(b => b.id === book.value?.id)
    })

    onMounted(async () => {
      const bookId = route.params.id
      const data = await fetchBookById(bookId)

      book.value = {
        id: data.id,
        title: data.volumeInfo?.title || 'Unknown',
        authors: data.volumeInfo?.authors || [],
        categories: data.volumeInfo?.categories || [],
        description: data.volumeInfo?.description || '',
        thumbnail: data.volumeInfo?.imageLinks?.thumbnail || 'https://via.placeholder.com/300x450?text=No+Cover'
      }

      // Load reviews
      const q = query(collection(db, 'booksRatings'), where('bookId', '==', bookId))
      onSnapshot(q, snapshot => {
        reviews.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      })
    })

    const handleAddToWishlist = () => {
      if (!isLoggedIn.value) {
        router.push('/login')
        return
      }
      if (isInReadBooks.value) return
      userStore.addToWishlist(book.value)
      alert('Added to Wish List!')
    }

    const handleAddToRead = async () => {
      if (!isLoggedIn.value) {
        router.push('/login')
        return
      }

      await userStore.addToRead(book.value)
      await userStore.removeFromWishlist(book.value.id)

      const modalEl = document.getElementById('ratingModal')
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl)
        modal.show()
      }
    }

    const submitRating = async () => {
      if (book.value) {
        await addDoc(collection(db, 'booksRatings'), {
          bookId: book.value.id,
          username: userStore.user.displayName || userStore.user.email,
          rating: rating.value,
          comment: comment.value,
          createdAt: serverTimestamp()
        })
        alert(`Rated ${rating.value} stars!`)
        const modalEl = document.getElementById('ratingModal')
        if (modalEl) {
          const modal = bootstrap.Modal.getInstance(modalEl)
          modal.hide()
        }
        comment.value = ''
        rating.value = 5
      }
    }

    return {
      book,
      rating,
      comment,
      reviews,
      handleAddToWishlist,
      handleAddToRead,
      submitRating,
      isLoggedIn,
      isInReadBooks
    }
  }
}
</script>

<style scoped>
/* ================= BOOK COVER ================= */
.book-cover {
  max-height: 700px;
  object-fit: cover;
  width: 100%;
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
  border-radius: 15px;
}

/* ================= BUTTONS ================= */
.btn-wishlist {
  background-color: #A78D78; /* светло кафево */
  color: #fff;
  border-radius: 30px;
  transition: all 0.3s ease;
}
.btn-wishlist:hover:not(:disabled) {
  background-color: #6E473B; /* темно кафево при hover */
}

.btn-read {
  background-color: #291C0E; /* темно кафево */
  color: #fff;
  border-radius: 30px;
  transition: all 0.3s ease;
}

/* ================= REVIEWS ================= */
.reviews-section {
  background-color: #F5E9DD; /* светло кафена позадина */
  margin-top: 50px;
}

.review-card {
  background-color: #E1D4C2; /* beige боја */
  transition: all 0.2s ease;
}
.review-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 15px rgba(0,0,0,0.15);
}
</style>

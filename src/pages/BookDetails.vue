
<template>
  <div class="container mt-4" v-if="book">
    <div class="row">
      <div class="col-md-4">
        <img :src="book.thumbnail" alt="book cover" class="img-fluid rounded" />
      </div>
      <div class="col-md-8">
        <h2>{{ book.title || 'No title available' }}</h2>
        <p><strong>Author:</strong> {{ book.authors.length ? book.authors.join(', ') : 'Unknown' }}</p>
        <p><strong>Category:</strong> {{ book.categories.length ? book.categories.join(', ') : 'N/A' }}</p>
        <p><strong>Description:</strong> {{ book.description || 'No description available' }}</p>

        <!-- Buttons -->
        <div class="mt-3">
          <button class="btn btn-warning me-2" @click="handleAddToWishlist">Add to Wish List</button>
          <button
            class="btn btn-success"
            @click="handleAddToRead"
            :disabled="!isLoggedIn"
          >
            Mark as Read
          </button>
        </div>
      </div>
    </div>

    <!-- Rating Modal -->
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
  </div>
</template>

<script>
import { useUserStore } from '../stores/userStore'
import { ref, onMounted, computed, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchBookById } from '../services/booksApi'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'


export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const userStore = useUserStore()

    const book = ref(null)
    const rating = ref(5)
    const comment = ref('')

    const isLoggedIn = computed(() => !!userStore.user)

    onMounted(async () => {
      const bookId = route.params.id
      const data = await fetchBookById(bookId)

      book.value = {
        id: data.id,
        title: data.volumeInfo?.title || 'Unknown',
        authors: data.volumeInfo?.authors || [],
        categories: data.volumeInfo?.categories || [],
        description: data.volumeInfo?.description || '',
        thumbnail: data.volumeInfo?.imageLinks?.thumbnail || 'https://via.placeholder.com/150x200?text=No+Cover'
      }
    })

    const handleAddToWishlist = () => {
      if (!isLoggedIn.value) {
        router.push('/login')
        return
      }
      userStore.addToWishlist(book.value)
      alert('Added to Wish List!')
    }

    const handleAddToRead = async () => {
      if (!isLoggedIn.value) {
        router.push('/login')
        return
      }

      // Додај книга во "Read"
      userStore.addToRead(book.value)

      // Почекај да се render-ува модалот
      await nextTick()
      const modalEl = document.getElementById('ratingModal')
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl)
        modal.show()
      }
    }

    const submitRating = () => {
      if (book.value) {
        userStore.rateBook(book.value.id, rating.value, comment.value)
        alert(`Rated ${rating.value} stars!`)
        const modalEl = document.getElementById('ratingModal')
        if (modalEl) {
          const modal = bootstrap.Modal.getInstance(modalEl)
          modal.hide()
        }
      }
    }

    return {
      book,
      rating,
      comment,
      submitRating,
      handleAddToWishlist,
      handleAddToRead,
      isLoggedIn
    }
  }
}
</script>

<style scoped>
img {
  max-height: 600px;
  object-fit: cover;
}
</style>

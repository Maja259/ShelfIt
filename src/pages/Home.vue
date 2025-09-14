<template>
  <div>
    <!-- HERO SECTION -->
    <section class="hero d-flex align-items-center text-light">
      <div class="container text-center">
        <h1 class="display-4 fw-bold">Добредојде во ShelfIt</h1>
        <p class="lead">
          Откриј нови книги, чувај ги омилените и сподели мислења со други љубители.
        </p>
        <router-link
          to="/wishlist"
          class="btn btn-lg mt-3"
          :style="{ backgroundColor: colors.brownDark, color: '#fff', borderRadius: '30px' }"
        >
          Explore Your Wishlist
        </router-link>
      </div>
    </section>

    <!-- BOOKS LIST -->
    <div class="container mt-5">
      <h2 class="mb-4">Books</h2>

      <!-- Filter/Search -->
      <div class="row mb-4">
        <div class="col-md-4 mb-2">
          <input
            type="text"
            class="form-control rounded-pill px-3"
            placeholder="Search by title or author"
            v-model="searchQuery"
            @keyup.enter="applyFilters"
          />
        </div>
        <div class="col-md-4 mb-2">
          <select class="form-select rounded-pill px-3" v-model="category" @change="applyFilters">
            <option value="">All Categories</option>
            <option value="fiction">Fiction</option>
            <option value="science">Science</option>
            <option value="history">History</option>
            <option value="fantasy">Fantasy</option>
          </select>
        </div>
        <div class="col-md-2 mb-2">
          <button
            class="btn w-100 rounded-pill"
            :style="{ backgroundColor: colors.brownDark, color: '#fff' }"
            @click="applyFilters"
          >
            Search
          </button>
        </div>
      </div>

      <!-- Books Grid -->
      <div class="row g-4">
        <div class="col-md-3" v-for="book in books" :key="book.id">
          <div class="card h-100 shadow-sm" :style="{ backgroundColor: colors.cardBg }">
            <img
              :src="book.thumbnail"
              class="card-img-top"
              :alt="book.title"
              style="height: 250px; object-fit: cover"
            />
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ book.title }}</h5>
              <p class="card-text text-muted">{{ book.authors.join(', ') }}</p>
              <router-link
                :to="`/book/${book.id}`"
                class="btn mt-auto rounded-pill"
                :style="{ backgroundColor: colors.brownDark, color: '#fff' }"
              >
                Details
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <nav aria-label="Page navigation" class="mt-4">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button
              class="page-link rounded-pill"
              :style="{ color: colors.brownDark }"
              @click="prevPage"
            >
              Previous
            </button>
          </li>
          <li class="page-item disabled">
            <span class="page-link rounded-pill" :style="{ backgroundColor: colors.accent, color: '#fff' }">
              Page {{ currentPage }} / {{ totalPages }}
            </span>
          </li>
          <li class="page-item" :class="{ disabled: currentPage >= totalPages }">
            <button
              class="page-link rounded-pill"
              :style="{ color: colors.brownDark }"
              @click="nextPage"
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script>
import { fetchBooks } from '../services/booksApi'
import BookCard from '../components/BookCard.vue'

export default {
  components: { BookCard },
  data() {
    return {
      books: [],
      totalBooks: 0,
      currentPage: 1,
      booksPerPage: 12,
      searchQuery: '',
      category: '',
      colors: {
        light: "#E1D4C2",
        accent: "#A78D78",
        brown: "#6E473B",
        brownDark: "#291C0E",
        cardBg: "#F5E9D8" // светло кафенкасто-жолта за позадина на картички
      }
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalBooks / this.booksPerPage)
    }
  },
  methods: {
    async loadBooks() {
      const startIndex = (this.currentPage - 1) * this.booksPerPage
      let query = this.category || 'fiction'
      if (this.searchQuery) {
        query += `+intitle:${this.searchQuery}+inauthor:${this.searchQuery}`
      }
      const { books, total } = await fetchBooks(query, startIndex, this.booksPerPage)
      this.books = (books || []).map(b => ({
        id: b.id || Math.random().toString(36).substring(2, 9),
        title: b.volumeInfo?.title || 'Untitled',
        authors: b.volumeInfo?.authors || ['Unknown Author'],
        categories: b.volumeInfo?.categories || ['Uncategorized'],
        thumbnail: b.volumeInfo?.imageLinks?.thumbnail || 'https://via.placeholder.com/150x200?text=No+Cover'
      }))
      this.totalBooks = total || 0
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        this.loadBooks()
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        this.loadBooks()
      }
    },
    applyFilters() {
      this.currentPage = 1
      this.loadBooks()
    }
  },
  mounted() {
    this.loadBooks()
  }
}
</script>

<style scoped>
.hero {
  background: url('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1600&q=80')
  center/cover no-repeat;
  min-height: 60vh;
}

.card {
  border: none;
  border-radius: 15px;
}
</style>

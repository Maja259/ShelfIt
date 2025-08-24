<template>
  <div class="container mt-4">
    <h2>Books</h2>

    <!-- Filter/Search форма -->
    <div class="row mb-3">
      <div class="col-md-4">
        <input
          type="text"
          class="form-control"
          placeholder="Search by title or author"
          v-model="searchQuery"
          @keyup.enter="applyFilters"
        />
      </div>
      <div class="col-md-4">
        <select class="form-select" v-model="category" @change="applyFilters">
          <option value="">All Categories</option>
          <option value="fiction">Fiction</option>
          <option value="science">Science</option>
          <option value="history">History</option>
          <option value="fantasy">Fantasy</option>
        </select>
      </div>
      <div class="col-md-2">
        <button class="btn btn-primary w-100" @click="applyFilters">Search</button>
      </div>
    </div>

    <!-- Books Grid -->
    <div class="row g-3">
      <div
        class="col-md-3"
        v-for="book in books"
        :key="book.id"
      >
        <router-link :to="`/book/${book.id}`" class="text-decoration-none">
          <BookCard :book="book" />
        </router-link>
      </div>
    </div>

    <!-- Pagination -->
    <nav aria-label="Page navigation example" class="mt-3">
      <ul class="pagination justify-content-center">
        <li class="page-item" :class="{ disabled: currentPage === 1 }">
          <button class="page-link" @click="prevPage">Previous</button>
        </li>
        <li class="page-item disabled">
          <span class="page-link">Page {{ currentPage }}</span>
        </li>
        <li class="page-item" :class="{ disabled: currentPage >= totalPages }">
          <button class="page-link" @click="nextPage">Next</button>
        </li>
      </ul>
    </nav>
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
      category: ''
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalBooks / this.booksPerPage)
    }
  },
  methods: {
    async loadBooks() {
      try {
        const startIndex = (this.currentPage - 1) * this.booksPerPage
        let query = this.category || 'fiction'
        if (this.searchQuery) {
          query += `+intitle:${this.searchQuery}+inauthor:${this.searchQuery}`
        }

        console.log("🔎 Sending query:", query, "StartIndex:", startIndex)

        const { books, total } = await fetchBooks(query, startIndex, this.booksPerPage)

        console.log("📚 API Raw Response:", books)
        console.log("📊 Total Items:", total)

        // Map books safely
        this.books = (books || []).map(b => ({
          id: b.id || Math.random().toString(36).substring(2, 9),
          title: b.volumeInfo?.title || 'Untitled',
          authors: b.volumeInfo?.authors || ['Unknown Author'],
          categories: b.volumeInfo?.categories || ['Uncategorized'],
          thumbnail: b.volumeInfo?.imageLinks?.thumbnail || 'https://via.placeholder.com/150x200?text=No+Cover'
        }))
        this.totalBooks = total || 0
      } catch (err) {
        console.error("❌ Error fetching books:", err)
      }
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

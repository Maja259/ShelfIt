<template>
  <div class="card h-100">
    <img
      :src="book.thumbnail"
      class="card-img-top"
      alt="Book cover"
    />
    <div class="card-body">
      <h5 class="card-title">{{ book.title }}</h5>
      <p class="card-text">
        <strong>Author:</strong> {{ book.authors.join(', ') }}
      </p>
      <p class="card-text">
        <strong>Category:</strong> {{ book.categories.join(', ') }}
      </p>
      <router-link :to="'/book/' + book.id" class="btn btn-primary">Details</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BookCard',
  props: {
    book: {
      type: Object,
      required: true
    }
  }
}
</script>

<template>
  <div>
    <Navbar />
    <main class="container mt-4">
      <router-view />
    </main>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'

export default {
  components: { Navbar }
}
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>

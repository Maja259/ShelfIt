<template>
  <div class="app-layout">
    <!-- HEADER / NAVBAR -->
    <nav class="navbar navbar-expand-lg shadow-sm" :style="{ backgroundColor: colors.dark }">
      <div class="container">
        <router-link class="navbar-brand fw-bold text-light" to="/">📚 ShelfIt</router-link>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link text-light" to="/">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-light" to="/wishlist">Wishlist</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-light" to="/profile">Profile</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-light" to="/login">Login</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- MAIN CONTENT -->
    <main class="flex-grow-1 py-4">
      <router-view />
    </main>

    <!-- FOOTER -->
    <footer class="text-light pt-5 pb-3" :style="{ backgroundColor: colors.brown }">
      <div class="container">
        <div class="row">
          <!-- About Us -->
          <div class="col-md-4 mb-3">
            <h5>About Us</h5>
            <p>
              ShelfIt е апликација за љубителите на книги каде можете да чувате вашата
              колекција, да пишувате коментари и да откривате нови наслови.
            </p>
          </div>
          <!-- Quick Links -->
          <div class="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul class="list-unstyled">
              <li><a href="#" class="text-light text-decoration-none">Home</a></li>
              <li><a href="#" class="text-light text-decoration-none">Wishlist</a></li>
              <li><a href="#" class="text-light text-decoration-none">Profile</a></li>
              <li><a href="#" class="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>
          <!-- Contact -->
          <div class="col-md-4 mb-3">
            <h5>Contact</h5>
            <p>Email: support@shelfit.com</p>
            <p>Phone: +389 70 123 456</p>
            <p>Location: Skopje, Macedonia</p>
          </div>
        </div>
        <hr class="border-light" />
        <p class="text-center mb-0">© {{ new Date().getFullYear() }} ShelfIt · All Rights Reserved</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: "Layout",
  setup() {
    return {
      colors: {
        light: "#E1D4C2",
        accent: "#A78D78",
        brown: "#6E473B",
        dark: "#291C0E"
      }
    }
  }
}
</script>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #E1D4C2; /* светла позадина */
}

main {
  flex: 1;
}

.nav-link {
  font-weight: 500;
  margin-left: 1rem;
}

.nav-link:hover {
  text-decoration: underline;
}
</style>

import { createRouter, createWebHistory } from 'vue-router'
import Home from "@/pages/Home.vue";
import Login from "@/pages/Login.vue";
import Register from "@/pages/Register.vue";
import Profile from "@/pages/Profile.vue";
import BookDetails from "@/pages/BookDetails.vue";
import WishList from "@/pages/WishList.vue";

const routes = [
  {path: "/", component: Home},
  {path: "/login", component: Login},
  {path: "/register", component: Register},
  {path: "/book/:id", component: BookDetails},
  {path: "/profile", component: Profile},
  {path: "/wishlist", component: WishList},
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router

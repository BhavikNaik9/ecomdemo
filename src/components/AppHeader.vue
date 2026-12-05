<script setup>
import { useRouter } from 'vue-router'
import { auth } from '../store/auth'
import { cart } from '../store/cart'

const router = useRouter()

function logout() {
  cart.clear()
  auth.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="site-header">
    <div class="site-header__inner">
      <RouterLink class="brand" to="/">NORA</RouterLink>
      <nav class="nav" aria-label="Primary">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/products">Shop</RouterLink>
        <RouterLink class="cart-link" to="/cart">
          Cart
          <span class="cart-count">{{ cart.count.value }}</span>
        </RouterLink>
        <button
          v-if="auth.isLoggedIn.value"
          class="btn btn--ghost logout-btn"
          type="button"
          @click="logout"
        >
          Logout
        </button>
      </nav>
    </div>
  </header>
</template>

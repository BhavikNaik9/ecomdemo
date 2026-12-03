<script setup>
import { cart } from '../store/cart'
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
      </nav>
    </div>
  </header>
</template>

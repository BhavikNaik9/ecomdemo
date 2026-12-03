<script setup>
import { products } from '../data/products'
import ProductCard from '../components/ProductCard.vue'
</script>

<template>
  <section class="page">
    <div class="section-head">
      <div>
        <h1>Shop</h1>
        <p>Twelve static pieces—add any to your cart without a backend.</p>
      </div>
      <RouterLink class="btn btn--ghost" to="/cart">Go to cart</RouterLink>
    </div>

    <div class="product-grid">
      <ProductCard
        v-for="(product, index) in products"
        :key="product.id"
        :product="product"
        :style="{ animationDelay: `${index * 40}ms` }"
      />
    </div>
  </section>
</template>

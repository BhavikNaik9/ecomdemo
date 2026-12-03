<script setup>
import { ref } from 'vue'
import { formatPrice } from '../data/products'
import { cart } from '../store/cart'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const added = ref(false)
let timer

function addToCart() {
  cart.add(props.product.id)
  added.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    added.value = false
  }, 1200)
}
</script>

<template>
  <article class="product-card">
    <div class="product-card__media">
      <img :src="product.image" :alt="product.name" loading="lazy" />
    </div>
    <div class="product-card__meta">
      <div>
        <h3 class="product-card__name">{{ product.name }}</h3>
        <p class="product-card__category">{{ product.category }}</p>
      </div>
      <div class="product-card__price">{{ formatPrice(product.price) }}</div>
    </div>
    <p class="product-card__desc">{{ product.description }}</p>
    <button class="btn btn--teal" type="button" @click="addToCart">
      {{ added ? 'Added' : 'Add to cart' }}
    </button>
  </article>
</template>

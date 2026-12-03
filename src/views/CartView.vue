<script setup>
import { useRouter } from 'vue-router'
import { formatPrice } from '../data/products'
import { cart } from '../store/cart'

const router = useRouter()

function placeOrder() {
  if (!cart.count.value) return
  cart.clear()
  router.push({ name: 'success' })
}
</script>

<template>
  <section class="page">
    <div v-if="!cart.items.value.length" class="cart-empty">
      <h1>Your cart is empty</h1>
      <p>Browse the collection and add a few pieces before checkout.</p>
      <RouterLink class="btn btn--teal" to="/products">Browse products</RouterLink>
    </div>

    <template v-else>
      <div class="section-head">
        <div>
          <h1>Cart</h1>
          <p>{{ cart.count.value }} item{{ cart.count.value === 1 ? '' : 's' }} ready for a demo checkout.</p>
        </div>
        <RouterLink class="btn btn--ghost" to="/products">Keep shopping</RouterLink>
      </div>

      <div class="cart-layout">
        <div class="cart-list">
          <article v-for="item in cart.items.value" :key="item.id" class="cart-row">
            <img :src="item.image" :alt="item.name" />
            <div>
              <h3>{{ item.name }}</h3>
              <p>{{ formatPrice(item.price) }} each</p>
              <div class="qty">
                <button type="button" aria-label="Decrease quantity" @click="cart.setQuantity(item.id, item.quantity - 1)">−</button>
                <input
                  :value="item.quantity"
                  type="number"
                  min="1"
                  aria-label="Quantity"
                  @change="cart.setQuantity(item.id, $event.target.value)"
                />
                <button type="button" aria-label="Increase quantity" @click="cart.setQuantity(item.id, item.quantity + 1)">+</button>
                <button class="btn btn--ghost" type="button" style="padding: 0.4rem 0.8rem; margin-left: 0.35rem" @click="cart.remove(item.id)">
                  Remove
                </button>
              </div>
            </div>
            <div class="cart-row__side">
              <strong>{{ formatPrice(item.lineTotal) }}</strong>
            </div>
          </article>
        </div>

        <div class="cart-summary">
          <div class="cart-summary__row">
            <span>Subtotal</span>
            <strong>{{ formatPrice(cart.subtotal.value) }}</strong>
          </div>
          <p style="margin: 0; color: var(--ink-soft); font-size: 0.9rem">
            Shipping and tax are skipped in this static demo.
          </p>
          <button class="btn btn--teal" type="button" @click="placeOrder">
            Place order
          </button>
        </div>
      </div>
    </template>
  </section>
</template>

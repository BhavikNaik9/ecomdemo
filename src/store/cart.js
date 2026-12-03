import { reactive, computed, watch } from 'vue'
import { products } from '../data/products'

const STORAGE_KEY = 'nora-cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const state = reactive({
  quantities: loadCart(),
})

watch(
  () => ({ ...state.quantities }),
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true },
)

export const cart = {
  items: computed(() =>
    Object.entries(state.quantities)
      .map(([id, quantity]) => {
        const product = products.find((p) => p.id === Number(id))
        if (!product || quantity < 1) return null
        return { ...product, quantity, lineTotal: product.price * quantity }
      })
      .filter(Boolean),
  ),

  count: computed(() =>
    Object.values(state.quantities).reduce((sum, qty) => sum + qty, 0),
  ),

  subtotal: computed(() =>
    cart.items.value.reduce((sum, item) => sum + item.lineTotal, 0),
  ),

  add(productId, amount = 1) {
    const id = String(productId)
    state.quantities[id] = (state.quantities[id] || 0) + amount
  },

  setQuantity(productId, quantity) {
    const id = String(productId)
    const next = Math.max(0, Math.floor(Number(quantity) || 0))
    if (next === 0) {
      delete state.quantities[id]
    } else {
      state.quantities[id] = next
    }
  },

  remove(productId) {
    delete state.quantities[String(productId)]
  },

  clear() {
    Object.keys(state.quantities).forEach((key) => delete state.quantities[key])
  },
}

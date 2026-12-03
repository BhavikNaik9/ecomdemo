import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import CartView from '../views/CartView.vue'
import SuccessView from '../views/SuccessView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/products', name: 'products', component: ProductsView },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/success', name: 'success', component: SuccessView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router

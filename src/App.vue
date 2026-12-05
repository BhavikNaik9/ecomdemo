<script setup>
import AppHeader from './components/AppHeader.vue'
import LoginModal from './components/LoginModal.vue'
import { auth } from './store/auth'
</script>

<template>
  <div class="app-shell">
    <LoginModal v-if="!auth.isLoggedIn.value" />
    <AppHeader />
    <main>
      <RouterView />
    </main>
    <footer class="site-footer">
      <div class="site-footer__inner">
        <span>NORA — everyday goods, made static.</span>
        <span>Demo store · no real checkout</span>
      </div>
    </footer>
  </div>
</template>

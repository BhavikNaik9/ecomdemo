<script setup>
</script>

<template>
  <section class="page">
    <div class="success">
      <div class="success__mark" aria-hidden="true">✓</div>
      <h1>Order placed</h1>
      <p>
        Thanks for trying the NORA demo. Your cart was cleared locally—no payment
        was processed and nothing was shipped.
      </p>
      <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap">
        <RouterLink class="btn btn--teal" to="/products">Shop again</RouterLink>
        <RouterLink class="btn btn--ghost" to="/">Back home</RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<template>
  <section class="hero">
    <div class="hero__media">
      <img
        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=80"
        alt="Sunlit living space with soft textiles and ceramics"
      />
    </div>
    <div class="hero__veil" aria-hidden="true"></div>
    <div class="hero__content">
      <h1 class="hero__brand">NORA</h1>
      <p class="hero__copy">
        Quiet essentials for home and everyday ritual—curated pieces you can browse,
        bag, and “checkout” in this fully static demo.
      </p>
      <div class="hero__actions">
        <RouterLink class="btn btn--teal" to="/products">Shop the collection</RouterLink>
        <RouterLink class="btn btn--ghost" to="/cart" style="color: white; border-color: rgba(255,255,255,0.35)">
          View cart
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { auth } from '../store/auth'

const input = ref('')

function onSubmit() {
  auth.login(input.value)
  input.value = ''
}
</script>

<template>
  <div class="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
    <div class="login-modal__panel">
      <h2 id="login-title">Login</h2>
      <p>Enter any code to continue.</p>
      <form class="login-modal__form" @submit.prevent="onSubmit">
        <input
          v-model="input"
          type="text"
          name="code"
          placeholder="code"
          autocomplete="off"
          required
        />
        <button class="btn btn--teal" type="submit">Login</button>
      </form>
    </div>
  </div>
</template>

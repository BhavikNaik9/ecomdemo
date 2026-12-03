import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Required for GitHub Pages project site: https://BhavikNaik9.github.io/ecomdemo/
  base: '/ecomdemo/',
})

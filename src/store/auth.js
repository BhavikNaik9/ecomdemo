import { computed, ref } from 'vue'

const STORAGE_KEY = 'nora-login-code'

function readStoredCode() {
  try {
    return localStorage.getItem(STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

const code = ref(readStoredCode())

export const auth = {
  code,
  isLoggedIn: computed(() => Boolean(code.value)),

  login(value) {
    const next = String(value || '').trim()
    if (!next) return false
    code.value = next
    localStorage.setItem(STORAGE_KEY, next)
    return true
  },

  logout() {
    code.value = ''
    localStorage.removeItem(STORAGE_KEY)
  },
}

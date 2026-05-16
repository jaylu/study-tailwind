import { ref } from 'vue'

const STORAGE_KEY = 'tailwindpath_dark'
const isDark = ref(localStorage.getItem(STORAGE_KEY) === 'true')

if (isDark.value) document.documentElement.classList.add('dark')

function toggle() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem(STORAGE_KEY, String(isDark.value))
}

export function useDarkMode() {
  return { isDark, toggle }
}

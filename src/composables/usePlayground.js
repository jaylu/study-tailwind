import { ref } from 'vue'

export function usePlayground(initialCode = '') {
  const code = ref(initialCode)

  function reset(starterCode) {
    code.value = starterCode
  }

  function loadSnippet(snippet) {
    code.value = snippet
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(code.value)
  }

  return { code, reset, loadSnippet, copyToClipboard }
}

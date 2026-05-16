import { ref, computed } from 'vue'
import chapters from '../data/chapters.js'

const STORAGE_KEY = 'tailwindpath_progress'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

const completed = ref(load())

function isComplete(slug) {
  return !!completed.value[slug]
}

function markComplete(slug) {
  completed.value = { ...completed.value, [slug]: true }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(completed.value))
}

function markIncomplete(slug) {
  const next = { ...completed.value }
  delete next[slug]
  completed.value = next
  localStorage.setItem(STORAGE_KEY, JSON.stringify(completed.value))
}

const completedCount = computed(() =>
  chapters.filter(c => completed.value[c.slug]).length
)

const totalCount = computed(() => chapters.length)

export function useProgress() {
  return { isComplete, markComplete, markIncomplete, completedCount, totalCount }
}

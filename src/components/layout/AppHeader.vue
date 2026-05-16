<script setup>
import { RouterLink } from 'vue-router'
import { useDarkMode } from '../../composables/useDarkMode.js'

const { isDark, toggle } = useDarkMode()
</script>

<template>
  <header class="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
    <div class="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-3">
      <RouterLink to="/" class="text-lg font-bold text-indigo-600 dark:text-indigo-400">
        TailwindPath
      </RouterLink>
      <nav class="flex items-center gap-1 sm:gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
        <RouterLink
          to="/learn"
          class="px-2 py-1 rounded hover:text-gray-900 dark:hover:text-white transition-colors"
          active-class="text-indigo-600 dark:text-indigo-400"
        >Learn</RouterLink>
        <RouterLink
          to="/playground"
          class="px-2 py-1 rounded hover:text-gray-900 dark:hover:text-white transition-colors"
          active-class="text-indigo-600 dark:text-indigo-400"
        >Playground</RouterLink>
        <button
          @click="toggle"
          class="ml-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <span v-if="isDark">☀️</span>
          <span v-else>🌙</span>
        </button>
      </nav>
    </div>
  </header>
</template>

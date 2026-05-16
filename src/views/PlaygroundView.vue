<script setup>
import { ref } from 'vue'
import PlaygroundPanel from '../components/playground/PlaygroundPanel.vue'

const BLANK = `<div class="min-h-screen bg-gray-50 flex items-center justify-center p-8">
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-md w-full text-center">
    <h1 class="text-2xl font-bold text-gray-900">Hello, Tailwind!</h1>
    <p class="mt-2 text-gray-500">Edit this HTML and see your changes live.</p>
    <button class="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
      Get started
    </button>
  </div>
</div>`

const code = ref(BLANK)
</script>

<template>
  <div class="flex flex-col" style="height: calc(100vh - 3.25rem)">
    <!-- Toolbar -->
    <div class="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex-shrink-0">
      <h1 class="text-sm font-semibold text-gray-700 dark:text-gray-300">Standalone Playground</h1>
      <button
        @click="code = BLANK"
        class="text-xs px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
      >
        Reset
      </button>
    </div>

    <div class="flex-1 min-h-0 bg-gray-900">
      <PlaygroundPanel
        v-model="code"
        :starter-code="BLANK"
        class="h-full"
      />
    </div>
  </div>
</template>

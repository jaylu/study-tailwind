<script setup>
import { RouterLink, useRoute } from 'vue-router'
import chapters from '../../data/chapters.js'
import { useProgress } from '../../composables/useProgress.js'

const route = useRoute()
const { isComplete } = useProgress()
</script>

<template>
  <nav class="w-56 flex-none hidden lg:block">
    <div class="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-6 pr-2">
      <p class="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-3 mb-3">
        Chapters
      </p>
      <ul class="space-y-0.5">
        <li v-for="(ch, i) in chapters" :key="ch.slug">
          <RouterLink
            :to="`/learn/${ch.slug}`"
            class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors"
            :class="route.params.slug === ch.slug
              ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-medium'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'"
          >
            <span
              class="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
              :class="isComplete(ch.slug)
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'"
            >
              {{ isComplete(ch.slug) ? '✓' : i + 1 }}
            </span>
            <span class="truncate">{{ ch.title }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

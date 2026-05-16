<script setup>
import { RouterLink } from 'vue-router'
import chapters from '../data/chapters.js'
import { useProgress } from '../composables/useProgress.js'

const { isComplete, completedCount, totalCount } = useProgress()
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Chapters</h1>
      <p class="mt-2 text-gray-600 dark:text-gray-400">
        Build a complete blog site, one chapter at a time.
      </p>
      <!-- progress bar -->
      <div v-if="completedCount > 0" class="mt-4 flex items-center gap-3">
        <div class="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            class="h-full bg-indigo-500 rounded-full transition-all duration-500"
            :style="{ width: `${(completedCount / totalCount) * 100}%` }"
          />
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
          {{ completedCount }}/{{ totalCount }}
        </span>
      </div>
    </div>

    <!-- Chapter list -->
    <ul class="space-y-3">
      <li v-for="(ch, i) in chapters" :key="ch.slug">
        <RouterLink
          :to="`/learn/${ch.slug}`"
          class="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border shadow-sm transition-all hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 group"
          :class="isComplete(ch.slug)
            ? 'border-green-200 dark:border-green-800'
            : 'border-gray-100 dark:border-gray-800'"
        >
          <!-- number / check -->
          <span
            class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
            :class="isComplete(ch.slug)
              ? 'bg-green-500 text-white'
              : 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400'"
          >
            {{ isComplete(ch.slug) ? '✓' : i + 1 }}
          </span>

          <!-- text -->
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors truncate">
              {{ ch.title }}
            </p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">{{ ch.summary }}</p>
          </div>

          <!-- time -->
          <span class="text-xs text-gray-400 dark:text-gray-500 flex-shrink-0">
            ~{{ ch.estimatedMinutes }} min
          </span>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

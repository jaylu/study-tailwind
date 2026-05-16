<script setup>
import { RouterLink } from 'vue-router'
import { useProgress } from '../composables/useProgress.js'

const { completedCount, totalCount } = useProgress()

const features = [
  { icon: '⚡', title: 'No context switching', body: 'Classes live in your markup. No separate stylesheet to maintain.' },
  { icon: '📐', title: 'Constraint-based design', body: 'A curated spacing and color scale keeps everything consistent.' },
  { icon: '🧩', title: 'Composable', body: 'Build any UI from small, single-purpose utility classes.' },
]
</script>

<template>
  <!-- Hero -->
  <section class="py-16 md:py-28 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
    <span class="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
      14 free chapters · no login required
    </span>
    <h1 class="text-4xl md:text-6xl font-bold leading-tight max-w-3xl mx-auto">
      Learn Tailwind CSS by building a real blog
    </h1>
    <p class="mt-5 text-lg md:text-xl text-indigo-100 max-w-xl mx-auto leading-relaxed">
      Hands-on lessons for developers who already know CSS. Each chapter adds one piece to a live blog you build from scratch.
    </p>
    <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-10">
      <RouterLink
        to="/learn"
        class="bg-white text-indigo-600 font-semibold px-8 py-3.5 rounded-xl hover:bg-indigo-50 transition-colors text-base"
      >
        Start learning →
      </RouterLink>
      <RouterLink
        to="/playground"
        class="border-2 border-white/40 text-white px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-base"
      >
        Open playground
      </RouterLink>
    </div>
  </section>

  <!-- Why Tailwind -->
  <section class="max-w-4xl mx-auto px-4 py-16">
    <h2 class="text-2xl font-bold text-center text-gray-900 dark:text-white mb-10">Why utility-first?</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="f in features"
        :key="f.title"
        class="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <span class="text-3xl">{{ f.icon }}</span>
        <h3 class="mt-3 font-semibold text-gray-900 dark:text-white">{{ f.title }}</h3>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ f.body }}</p>
      </div>
    </div>
  </section>

  <!-- Progress strip (if started) -->
  <section v-if="completedCount > 0" class="max-w-4xl mx-auto px-4 pb-8">
    <div class="bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl p-5 flex items-center gap-4">
      <div class="flex-1">
        <p class="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
          You've completed {{ completedCount }} of {{ totalCount }} chapters
        </p>
        <div class="mt-2 h-2 bg-indigo-100 dark:bg-indigo-900 rounded-full overflow-hidden">
          <div
            class="h-full bg-indigo-500 rounded-full transition-all duration-500"
            :style="{ width: `${(completedCount / totalCount) * 100}%` }"
          />
        </div>
      </div>
      <RouterLink
        to="/learn"
        class="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors flex-shrink-0"
      >
        Continue →
      </RouterLink>
    </div>
  </section>
</template>

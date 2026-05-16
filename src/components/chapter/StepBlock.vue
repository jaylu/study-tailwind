<script setup>
defineProps({
  step: Object,
  index: Number,
})
const emit = defineEmits(['load'])
</script>

<template>
  <div class="relative pl-8 pb-8">
    <!-- connector line -->
    <div class="absolute left-3 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700" />
    <!-- step dot -->
    <div class="absolute left-0.5 top-1 w-5 h-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold z-10">
      {{ index + 1 }}
    </div>

    <h3 class="font-semibold text-gray-900 dark:text-white text-sm mb-2">{{ step.title }}</h3>
    <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">{{ step.explanation }}</p>

    <div class="relative">
      <pre class="bg-gray-900 text-gray-100 text-xs rounded-xl p-4 overflow-x-auto leading-relaxed"><code>{{ step.code }}</code></pre>
      <button
        @click="$emit('load', step.code)"
        class="absolute top-2 right-2 text-xs px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
      >
        Try it →
      </button>
    </div>
  </div>
</template>

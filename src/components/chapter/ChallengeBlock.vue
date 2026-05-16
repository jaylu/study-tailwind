<script setup>
defineProps({ challenge: Object })
const emit = defineEmits(['load'])
</script>

<template>
  <div class="rounded-xl border-2 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-5">
    <div class="flex items-center gap-2 mb-3">
      <span class="text-amber-500 text-lg">🎯</span>
      <h3 class="font-semibold text-amber-900 dark:text-amber-200 text-sm">Challenge</h3>
    </div>
    <p class="text-sm text-amber-800 dark:text-amber-300 leading-relaxed mb-3">
      {{ challenge.description }}
    </p>
    <details class="mb-4">
      <summary class="text-xs text-amber-700 dark:text-amber-400 cursor-pointer hover:text-amber-900 dark:hover:text-amber-200 font-medium">
        Show hint
      </summary>
      <p class="mt-2 text-xs text-amber-700 dark:text-amber-400 leading-relaxed bg-amber-100 dark:bg-amber-900/40 rounded-lg px-3 py-2">
        {{ challenge.hint }}
      </p>
    </details>
    <button
      @click="$emit('load', challenge.starter)"
      class="text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-colors"
    >
      Load challenge in playground →
    </button>
  </div>
</template>

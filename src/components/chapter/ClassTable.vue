<script setup>
defineProps({ classes: Array })
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
    <table class="w-full text-xs">
      <thead class="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        <tr>
          <th class="px-3 py-2.5 text-left font-semibold w-2/5">Class</th>
          <th class="px-3 py-2.5 text-left font-semibold w-1/4">Effect</th>
          <th class="px-3 py-2.5 text-left font-semibold">CSS equivalent</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
        <tr
          v-for="cls in classes"
          :key="cls.name"
          class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
        >
          <td class="px-3 py-2.5">
            <code class="font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-1.5 py-0.5 rounded">{{ cls.name }}</code>
          </td>
          <td class="px-3 py-2.5 text-gray-700 dark:text-gray-300">{{ cls.effect }}</td>
          <td class="px-3 py-2.5 font-mono text-gray-500 dark:text-gray-400">{{ cls.css }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

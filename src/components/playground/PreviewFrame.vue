<script setup>
import { computed } from 'vue'

const props = defineProps({ code: String })

const srcdoc = computed(() => `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    body { font-family: ui-sans-serif, system-ui, sans-serif; }
  </style>
</head>
<body>
${props.code || ''}
</body>
</html>`)
</script>

<template>
  <iframe
    :srcdoc="srcdoc"
    sandbox="allow-scripts"
    class="w-full h-full border-0 bg-white"
    title="Preview"
  />
</template>

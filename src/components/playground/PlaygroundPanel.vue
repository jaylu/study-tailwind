<script setup>
import { ref, watch } from 'vue'
import CodeEditor from './CodeEditor.vue'
import PreviewFrame from './PreviewFrame.vue'

const props = defineProps({
  modelValue: String,
  starterCode: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])

const previewCode = ref(props.modelValue || '')
const copied = ref(false)
let debounceTimer = null

watch(() => props.modelValue, val => {
  previewCode.value = val || ''
})

function onEditorUpdate(val) {
  emit('update:modelValue', val)
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => { previewCode.value = val }, 300)
}

function reset() {
  emit('update:modelValue', props.starterCode)
}

async function copy() {
  await navigator.clipboard.writeText(props.modelValue || '')
  copied.value = true
  setTimeout(() => { copied.value = false }, 1500)
}
</script>

<template>
  <div class="flex flex-col h-full">
    <!-- Toolbar -->
    <div class="flex items-center justify-between px-3 py-2 bg-gray-800 border-b border-gray-700 flex-shrink-0">
      <span class="text-xs font-medium text-gray-400 uppercase tracking-wider">Playground</span>
      <div class="flex gap-2">
        <button
          @click="reset"
          class="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors"
        >Reset</button>
        <button
          @click="copy"
          class="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors"
        >{{ copied ? 'Copied!' : 'Copy' }}</button>
      </div>
    </div>

    <!-- Editor (top half) -->
    <div class="flex-1 overflow-hidden min-h-0">
      <CodeEditor
        :model-value="modelValue"
        @update:model-value="onEditorUpdate"
        class="h-full"
      />
    </div>

    <!-- Divider -->
    <div class="h-px bg-gray-700 flex-shrink-0" />

    <!-- Preview (bottom half) -->
    <div class="flex-1 overflow-hidden min-h-0 bg-white">
      <PreviewFrame :code="previewCode" class="h-full" />
    </div>
  </div>
</template>

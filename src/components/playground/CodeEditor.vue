<script setup>
import { onMounted, onBeforeUnmount, watch, ref } from 'vue'
import { EditorView, basicSetup } from 'codemirror'
import { html } from '@codemirror/lang-html'
import { oneDark } from '@codemirror/theme-one-dark'

const props = defineProps({ modelValue: String, dark: Boolean })
const emit = defineEmits(['update:modelValue'])

const container = ref(null)
let view = null

onMounted(() => {
  view = new EditorView({
    doc: props.modelValue || '',
    extensions: [
      basicSetup,
      html(),
      oneDark,
      EditorView.updateListener.of(update => {
        if (update.docChanged) {
          emit('update:modelValue', update.state.doc.toString())
        }
      }),
    ],
    parent: container.value,
  })
})

onBeforeUnmount(() => view?.destroy())

watch(() => props.modelValue, val => {
  if (!view) return
  const current = view.state.doc.toString()
  if (val !== current) {
    view.dispatch({
      changes: { from: 0, to: current.length, insert: val || '' },
    })
  }
})
</script>

<template>
  <div ref="container" class="h-full overflow-auto text-sm" />
</template>

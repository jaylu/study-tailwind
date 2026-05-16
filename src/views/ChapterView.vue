<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import ChapterSidebar from '../components/layout/ChapterSidebar.vue'
import StepBlock from '../components/chapter/StepBlock.vue'
import ClassTable from '../components/chapter/ClassTable.vue'
import ChallengeBlock from '../components/chapter/ChallengeBlock.vue'
import PlaygroundPanel from '../components/playground/PlaygroundPanel.vue'
import chapters from '../data/chapters.js'
import { useProgress } from '../composables/useProgress.js'

const route = useRoute()
const router = useRouter()
const { isComplete, markComplete, markIncomplete } = useProgress()

const chapterData = ref(null)
const editorCode = ref('')

const currentIndex = computed(() =>
  chapters.findIndex(c => c.slug === route.params.slug)
)
const meta = computed(() => chapters[currentIndex.value])
const prevChapter = computed(() => chapters[currentIndex.value - 1] ?? null)
const nextChapter = computed(() => chapters[currentIndex.value + 1] ?? null)
const complete = computed(() => isComplete(route.params.slug))

async function loadChapter(slug) {
  chapterData.value = null
  try {
    const mod = await import(`../data/chapters/${String(currentIndex.value + 1).padStart(2, '0')}-${slug}.js`)
    chapterData.value = mod.default
    editorCode.value = mod.default.starter || ''
  } catch (e) {
    chapterData.value = { error: true }
  }
}

watch(() => route.params.slug, slug => {
  if (slug) loadChapter(slug)
}, { immediate: true })

function loadInPlayground(code) {
  editorCode.value = code
}

function toggleComplete() {
  if (complete.value) {
    markIncomplete(route.params.slug)
  } else {
    markComplete(route.params.slug)
  }
}
</script>

<template>
  <div class="flex">
    <ChapterSidebar />

    <!-- Main split layout -->
    <div class="flex-1 min-w-0 flex h-[calc(100vh-3.25rem)]">

      <!-- Lesson panel -->
      <div class="w-full lg:w-1/2 xl:w-2/5 overflow-y-auto border-r border-gray-200 dark:border-gray-800 flex flex-col">

        <!-- Loading -->
        <div v-if="!chapterData" class="flex-1 flex items-center justify-center text-gray-400">
          Loading…
        </div>

        <!-- Error -->
        <div v-else-if="chapterData.error" class="flex-1 flex items-center justify-center text-red-400">
          Chapter not found.
        </div>

        <!-- Content -->
        <div v-else class="p-6 space-y-8 flex-1">
          <!-- Chapter heading -->
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-1">
              Chapter {{ currentIndex + 1 }} · ~{{ meta?.estimatedMinutes }} min
            </p>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ meta?.title }}</h1>
            <p class="mt-2 text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{{ meta?.summary }}</p>
          </div>

          <!-- Concepts -->
          <div class="space-y-2">
            <h2 class="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Concepts</h2>
            <ul class="space-y-2">
              <li
                v-for="(c, i) in chapterData.concepts"
                :key="i"
                class="flex gap-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                <span class="text-indigo-400 flex-shrink-0 mt-0.5">▸</span>
                <span>{{ c }}</span>
              </li>
            </ul>
          </div>

          <!-- Steps -->
          <div>
            <h2 class="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-5">Step by step</h2>
            <div>
              <StepBlock
                v-for="(step, i) in chapterData.steps"
                :key="i"
                :step="step"
                :index="i"
                @load="loadInPlayground"
              />
            </div>
          </div>

          <!-- Key classes -->
          <div>
            <h2 class="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">Key classes</h2>
            <ClassTable :classes="chapterData.classes" />
          </div>

          <!-- Challenge -->
          <ChallengeBlock
            v-if="chapterData.challenge"
            :challenge="chapterData.challenge"
            @load="loadInPlayground"
          />

          <!-- Mark complete -->
          <button
            @click="toggleComplete"
            class="w-full py-3 rounded-xl font-semibold text-sm transition-colors"
            :class="complete
              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'"
          >
            {{ complete ? '✓ Completed — click to undo' : 'Mark as complete' }}
          </button>
        </div>

        <!-- Bottom nav -->
        <div class="flex justify-between items-center px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
          <RouterLink
            v-if="prevChapter"
            :to="`/learn/${prevChapter.slug}`"
            class="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
          >
            ← {{ prevChapter.title }}
          </RouterLink>
          <span v-else />
          <RouterLink
            v-if="nextChapter"
            :to="`/learn/${nextChapter.slug}`"
            class="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors flex items-center gap-1"
          >
            {{ nextChapter.title }} →
          </RouterLink>
          <RouterLink
            v-else
            to="/learn"
            class="text-sm font-medium text-green-600 dark:text-green-400 hover:text-green-800 transition-colors"
          >
            All done! Back to chapters ✓
          </RouterLink>
        </div>
      </div>

      <!-- Playground panel -->
      <div class="hidden lg:flex flex-col flex-1 min-w-0 bg-gray-900">
        <PlaygroundPanel
          v-if="chapterData && !chapterData.error"
          v-model="editorCode"
          :starter-code="chapterData?.starter || ''"
          class="h-full"
        />
      </div>
    </div>
  </div>
</template>

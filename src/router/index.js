import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LearnView from '../views/LearnView.vue'
import ChapterView from '../views/ChapterView.vue'
import PlaygroundView from '../views/PlaygroundView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/learn', component: LearnView },
    { path: '/learn/:slug', component: ChapterView },
    { path: '/playground', component: PlaygroundView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

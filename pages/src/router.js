import { createRouter, createWebHistory } from 'vue-router'
import Workbench from './layouts/Workbench.vue'
import Welcome from './pages/Welcome.vue'
import { scenarios } from './catalog.js'
import { applyDocumentSeo, homeDocument, scenarioDocument } from './seo.js'

if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const path = window.location.hash.slice(1).split('?')[0]
  window.history.replaceState(null, '', `${base}${path}${window.location.search}`)
}

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Workbench,
      children: [
        { path: '', name: 'home', component: Welcome },
        ...scenarios.map((scenario) => ({
          path: `${scenario.group}/${scenario.id}`,
          component: scenario.page,
          meta: { scenario },
        })),
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  const scenario = to.meta.scenario
  applyDocumentSeo(scenario ? scenarioDocument(scenario) : homeDocument(scenarios))
})

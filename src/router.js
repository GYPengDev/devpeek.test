import { createRouter, createWebHashHistory } from 'vue-router'
import Workbench from './layouts/Workbench.vue'
import Welcome from './pages/Welcome.vue'
import { scenarios } from './catalog.js'

export const router = createRouter({
  history: createWebHashHistory(),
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

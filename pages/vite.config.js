import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { homeDocument } from './src/seo.js'
import { applySeoTemplate, loadScenarios } from './scripts/seo-pages.mjs'

function seoIndex() {
  return {
    name: 'devpeek-seo-index',
    async transformIndexHtml(html, ctx) {
      const scenarios = await loadScenarios()
      const linkBase = ctx.server ? '' : undefined
      return applySeoTemplate(html, homeDocument(scenarios), linkBase)
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/playground/' : '/',
  plugins: [vue(), seoIndex()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8787',
      '/ws': {
        target: 'http://127.0.0.1:8787',
        ws: true,
      },
    },
  },
}))

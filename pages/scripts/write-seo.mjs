import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { canonicalUrl, scenarioDocument } from '../src/seo.js'
import { applySeoTemplate, homeDocument, loadScenarios } from './seo-pages.mjs'

const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')
const scenarios = await loadScenarios()

await writeFile(join(dist, 'index.html'), applySeoTemplate(template, homeDocument(scenarios)))

for (const meta of scenarios) {
  const file = join(dist, meta.group, meta.id, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, applySeoTemplate(template, scenarioDocument(meta)))
}

const urls = ['/', ...scenarios.map((item) => `/${item.group}/${item.id}`)]
const body = urls.map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`).join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
)

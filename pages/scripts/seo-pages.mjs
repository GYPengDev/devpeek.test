import { readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { homeDocument, renderBody, renderHead } from '../src/seo.js'

const pagesRoot = join(dirname(fileURLToPath(import.meta.url)), '..')

export async function loadScenarios() {
  const dir = join(pagesRoot, 'src/scenarios')
  const folders = await readdir(dir)
  const scenarios = []
  for (const folder of folders) {
    const mod = await import(pathToFileURL(join(dir, folder, 'meta.js')).href)
    scenarios.push(mod.default)
  }
  scenarios.sort((a, b) => {
    const orderDiff = (a.order ?? 99) - (b.order ?? 99)
    if (orderDiff !== 0) return orderDiff
    return a.title.localeCompare(b.title, 'zh')
  })
  return scenarios
}

export function applySeoTemplate(html, doc, linkBase) {
  if (!html.includes('<!--seo:head-->') || !html.includes('<!--seo:body-->')) {
    throw new Error('index.html 缺少 seo 标记')
  }
  const head = renderHead(doc).split('\n').map((line) => `    ${line}`).join('\n')
  const body = renderBody(doc, linkBase)
  return html
    .replace(/<!--seo:head-->[\s\S]*?<!--\/seo:head-->/, `<!--seo:head-->\n${head}\n    <!--/seo:head-->`)
    .replace(/<!--seo:body-->[\s\S]*?<!--\/seo:body-->/, `<!--seo:body-->${body}<!--/seo:body-->`)
}

export { homeDocument }

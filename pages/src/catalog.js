export const groups = [
  { id: 'transform', title: '参数转换 · 请求' },
  { id: 'response', title: '参数转换 · 响应' },
]

const metaModules = import.meta.glob('./scenarios/*/meta.js', { eager: true })
const pageModules = import.meta.glob('./scenarios/*/Page.vue')

export const scenarios = Object.entries(metaModules)
  .map(([path, mod]) => {
    const folder = path.split('/')[2]
    const meta = mod.default
    return {
      ...meta,
      folder,
      path: `/${meta.group}/${meta.id}`,
      page: pageModules[`./scenarios/${folder}/Page.vue`],
    }
  })
  .sort((a, b) => {
    const orderDiff = (a.order ?? 99) - (b.order ?? 99)
    if (orderDiff !== 0) return orderDiff
    return a.title.localeCompare(b.title, 'zh')
  })

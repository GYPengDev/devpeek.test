export const SITE_ORIGIN = 'https://devpeek.ypgao.com'
export const SITE_BASE = '/playground'
export const SITE_NAME = 'DevPeek 功能测试'

export const groups = [
  { id: 'transform', title: '参数转换 · 请求' },
  { id: 'response', title: '参数转换 · 响应' },
]

const HOME_TITLE = 'DevPeek 功能测试：请求与响应参数转换'
const HOME_DESCRIPTION = 'DevPeek 参数转换的公开用例。覆盖 Base64、AES、DES、3DES、RSA、MD5、SHA-256 与 HMAC，分别演示请求解密和响应解密。'

export function canonicalUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (normalized === '/') return `${SITE_ORIGIN}${SITE_BASE}`
  return `${SITE_ORIGIN}${SITE_BASE}${normalized}`
}

function homeHref(linkBase = SITE_BASE) {
  return linkBase || '/'
}

export function homeDocument(items = []) {
  return {
    path: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    items: items.map((item) => ({
      title: item.title,
      description: oneLine(item.summary || item.description),
      path: item.path || `/${item.group}/${item.id}`,
      group: item.group,
    })),
  }
}

export function scenarioDocument(meta) {
  const kind = meta.group === 'response' ? '响应解密' : '请求解密'
  return {
    path: `/${meta.group}/${meta.id}`,
    title: `${meta.title} ${kind} · ${SITE_NAME}`,
    description: oneLine(meta.summary),
    kind,
    heading: meta.title,
  }
}

export function renderHead(doc) {
  const url = canonicalUrl(doc.path)
  const title = escapeHtml(doc.title)
  const description = escapeHtml(doc.description)
  const json = JSON.stringify(jsonLd(doc)).replace(/</g, '\\u003c')
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="index,follow" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="sitemap" type="application/xml" title="Sitemap" href="${canonicalUrl('/sitemap.xml')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="zh_CN" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<script type="application/ld+json" id="seo-jsonld">${json}</script>`,
  ].join('\n')
}

export function renderBody(doc, linkBase = SITE_BASE) {
  if (!doc.items) {
    return [
      '<main>',
      `<h1>${escapeHtml(doc.heading)}</h1>`,
      `<p>${escapeHtml(doc.description)}</p>`,
      `<p><a href="${homeHref(linkBase)}">全部参数转换用例</a></p>`,
      '</main>',
    ].join('')
  }

  const sections = groups.map((group) => {
    const items = doc.items.filter((item) => item.group === group.id)
    const lis = items.map((item) => (
      `<li><a href="${linkBase}${item.path}">${escapeHtml(item.title)}</a>：${escapeHtml(item.description)}</li>`
    )).join('')
    return `<section><h2>${escapeHtml(group.title)}</h2><ul>${lis}</ul></section>`
  }).join('')

  return [
    '<main>',
    '<h1>请求与响应参数转换</h1>',
    `<p>${escapeHtml(doc.description)}</p>`,
    sections,
    '</main>',
  ].join('')
}

export function applyDocumentSeo(doc) {
  if (typeof document === 'undefined') return
  const url = canonicalUrl(doc.path)
  document.title = doc.title
  upsertMeta('name', 'description', doc.description)
  upsertMeta('name', 'robots', 'index,follow')
  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:locale', 'zh_CN')
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('property', 'og:title', doc.title)
  upsertMeta('property', 'og:description', doc.description)
  upsertMeta('property', 'og:url', url)
  upsertMeta('name', 'twitter:card', 'summary')
  upsertMeta('name', 'twitter:title', doc.title)
  upsertMeta('name', 'twitter:description', doc.description)
  upsertLink('canonical', url)
  upsertLink('sitemap', canonicalUrl('/sitemap.xml'), 'application/xml')
  let script = document.getElementById('seo-jsonld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'seo-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(jsonLd(doc))
}

export function applyNotFoundSeo() {
  if (typeof document === 'undefined') return
  document.title = `页面不存在 · ${SITE_NAME}`
  upsertMeta('name', 'description', '这个地址没有对应的参数转换用例。')
  upsertMeta('name', 'robots', 'noindex, follow')
  document.head.querySelector('link[rel="canonical"]')?.remove()
  document.getElementById('seo-jsonld')?.remove()
}

function jsonLd(doc) {
  const url = canonicalUrl(doc.path)
  const website = {
    '@type': 'WebSite',
    name: SITE_NAME,
    url: canonicalUrl('/'),
  }
  if (doc.items) {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: doc.title,
      description: doc.description,
      url,
      inLanguage: 'zh-CN',
      isPartOf: website,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: doc.items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${item.title} ${item.group === 'response' ? '响应解密' : '请求解密'}`,
          url: canonicalUrl(item.path),
        })),
      },
    }
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: doc.title,
    description: doc.description,
    url,
    inLanguage: 'zh-CN',
    isPartOf: website,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: `${doc.heading} ${doc.kind}`, item: url },
      ],
    },
  }
}

function oneLine(text) {
  return String(text || '').replace(/\s+/g, ' ').trim()
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href, type) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
  if (type) el.type = type
}

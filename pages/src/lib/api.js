/** 默认同源。设置 VITE_API_BASE 时才打到别的源。 */
export const API_BASE = import.meta.env.VITE_API_BASE ?? ''
export const WS_BASE = API_BASE ? API_BASE.replace(/^http/, 'ws') : ''

/** 生产构建挂在 /playground/ 下，接口也走这个前缀。本地开发仍是 /api。 */
function sameOriginPath(path) {
  if (API_BASE) return path
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  return `${base}${path}`
}

export function apiUrl(path, query) {
  const url = new URL(sameOriginPath(path), API_BASE || 'http://127.0.0.1')
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value != null) url.searchParams.set(key, String(value))
    }
  }
  if (!API_BASE) return `${url.pathname}${url.search}`
  return url.toString()
}

export async function apiRequest(method, path, { query, headers, body, rawBody } = {}) {
  const url = apiUrl(path, query)
  const started = performance.now()
  const init = {
    method,
    headers: { ...headers },
  }
  if (rawBody != null) {
    init.body = rawBody
  } else if (body != null) {
    init.headers['Content-Type'] = init.headers['Content-Type'] || 'application/json'
    init.body = typeof body === 'string' ? body : JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(url, init)
  } catch (err) {
    return {
      ok: false,
      url,
      method,
      status: 0,
      durationMs: Math.round(performance.now() - started),
      error: err.message || String(err),
      summary: '请求未发出或被中断（检查 API 是否已启动、代理是否指向 DevPeek）',
      bodyText: '',
    }
  }

  const bodyText = await response.text()
  let json = null
  try {
    json = bodyText ? JSON.parse(bodyText) : null
  } catch {
    json = null
  }

  return {
    ok: response.ok,
    url,
    method,
    status: response.status,
    durationMs: Math.round(performance.now() - started),
    summary: json ? JSON.stringify(json).slice(0, 180) : bodyText.slice(0, 180),
    bodyText,
    json,
  }
}

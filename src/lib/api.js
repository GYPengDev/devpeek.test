export const API_BASE = import.meta.env.VITE_API_BASE || 'http://172.20.3.82:4177'
export const WS_BASE = API_BASE.replace(/^http/, 'ws')

export function apiUrl(path, query) {
  const url = new URL(path, API_BASE)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value != null) url.searchParams.set(key, String(value))
    }
  }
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

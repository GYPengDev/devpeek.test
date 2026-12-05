import {
  packCase,
  unpackCase,
  CRYPTO_CASES,
  packFormMultiRequest,
  packFormMultiResponse,
} from './demoCrypto.mjs'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Demo-Token',
  'Access-Control-Expose-Headers': 'X-Echo-Method, Set-Cookie',
}

function withCors(extra = {}) {
  const headers = new Headers(CORS_HEADERS)
  for (const [key, value] of Object.entries(extra)) {
    headers.set(key, value)
  }
  return headers
}

function sendJson(status, data, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: withCors({ 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders }),
  })
}

function sendText(status, body, contentType = 'text/plain; charset=utf-8', extraHeaders = {}) {
  return new Response(body, {
    status,
    headers: withCors({ 'Content-Type': contentType, ...extraHeaders }),
  })
}

function parseJsonSafe(text) {
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

function pickHeaders(request) {
  const out = {}
  request.headers.forEach((value, key) => {
    out[key] = value
  })
  return out
}

/** 只允许站内路径，避免开放跳转把用例域名送进黑名单。 */
function safeRedirectTarget(raw) {
  const to = raw || '/api/echo?from=redirect'
  if (!to.startsWith('/') || to.startsWith('//') || to.includes('\\')) {
    return '/api/echo?from=redirect'
  }
  return to
}

export async function handleHttp(request) {
  const url = new URL(request.url)
  const path = url.pathname

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: withCors() })
  }

  if (path === '/api/health') {
    return sendJson(200, { ok: true, service: 'devpeek-test-api' })
  }

  const rawText = request.method === 'GET' || request.method === 'HEAD' ? '' : await request.text()

  if (path === '/api/crypto/pack-form-multi' && request.method === 'POST') {
    const json = parseJsonSafe(rawText) || {}
    try {
      return sendJson(200, { ok: true, ciphers: packFormMultiRequest(json.plains || {}) })
    } catch (err) {
      return sendJson(500, { ok: false, error: String(err.message || err) })
    }
  }

  if (path === '/api/transform/aes-form-multi' && request.method === 'POST') {
    const responseCiphers = packFormMultiResponse()
    const out = new URLSearchParams()
    for (const [key, value] of Object.entries(responseCiphers)) {
      out.set(key, value)
    }
    out.set('ok', '1')
    return sendText(200, out.toString(), 'application/x-www-form-urlencoded; charset=utf-8')
  }

  if (path === '/api/crypto/pack' && request.method === 'POST') {
    const json = parseJsonSafe(rawText) || {}
    const id = String(json.id || '')
    if (!CRYPTO_CASES[id]) {
      return sendJson(400, { ok: false, error: 'unknown crypto case', id })
    }
    try {
      return sendJson(200, { ok: true, ...packCase(id, json.plain ?? 'hello-devpeek') })
    } catch (err) {
      return sendJson(500, { ok: false, error: String(err.message || err) })
    }
  }

  if (path.startsWith('/api/transform/') && request.method === 'POST') {
    const id = path.slice('/api/transform/'.length)
    if (!CRYPTO_CASES[id]) {
      return sendJson(404, { ok: false, error: 'unknown transform case', id })
    }
    const json = parseJsonSafe(rawText) || {}
    const cipher = String(json.data ?? '')
    try {
      const unpacked = unpackCase(id, cipher)
      return sendJson(200, {
        ok: true,
        id,
        algorithm: CRYPTO_CASES[id].algorithmId,
        received: cipher,
        reversible: unpacked.reversible,
        decrypted: unpacked.plain,
        decryptError: unpacked.error || undefined,
      })
    } catch (err) {
      return sendJson(400, {
        ok: false,
        id,
        received: cipher,
        error: String(err.message || err),
      })
    }
  }

  if (path.startsWith('/api/response-shape/') && request.method === 'GET') {
    const shape = path.slice('/api/response-shape/'.length)
    const algo = String(url.searchParams.get('algo') || 'aes-gcm')
    const plain = String(url.searchParams.get('plain') || 'hello-devpeek').slice(0, 1024)
    if (!CRYPTO_CASES[algo] || !CRYPTO_CASES[algo].reversible) {
      return sendJson(400, { ok: false, error: 'algo must be a reversible crypto case', algo })
    }
    try {
      if (shape === 'json') {
        const blob = JSON.stringify({ ok: true, msg: plain, user: 'alice' })
        const packed = packCase(algo, blob)
        return sendText(200, packed.cipher, 'text/plain; charset=utf-8')
      }
      const packed = packCase(algo, plain)
      if (shape === 'field') {
        return sendJson(200, { ok: true, shape, algorithm: algo, data: packed.cipher })
      }
      if (shape === 'nested') {
        return sendJson(200, { ok: true, shape, result: { data: packed.cipher } })
      }
      if (shape === 'array') {
        return sendJson(200, { ok: true, list: [{ data: packed.cipher }] })
      }
      if (shape === 'whole') {
        return sendText(200, packed.cipher, 'text/plain; charset=utf-8')
      }
      if (shape === 'octet') {
        return sendText(200, JSON.stringify({ ok: true, data: packed.cipher }), 'application/octet-stream')
      }
      return sendJson(404, { ok: false, error: 'unknown response shape', shape })
    } catch (err) {
      return sendJson(500, { ok: false, error: String(err.message || err) })
    }
  }

  if (path.startsWith('/api/response/') && request.method === 'GET') {
    const id = path.slice('/api/response/'.length)
    if (!CRYPTO_CASES[id] || !CRYPTO_CASES[id].reversible) {
      return sendJson(404, { ok: false, error: 'unknown response case', id })
    }
    const plain = String(url.searchParams.get('plain') || 'hello-devpeek').slice(0, 1024)
    try {
      const packed = packCase(id, plain)
      return sendJson(200, {
        ok: true,
        id,
        algorithm: packed.algorithmId,
        data: packed.cipher,
      })
    } catch (err) {
      return sendJson(500, { ok: false, error: String(err.message || err) })
    }
  }

  if (path === '/api/echo') {
    const json = parseJsonSafe(rawText)
    return sendJson(
      200,
      {
        ok: true,
        method: request.method,
        path,
        query: Object.fromEntries(url.searchParams),
        headers: pickHeaders(request),
        contentType: request.headers.get('content-type') || '',
        bodyBytes: new TextEncoder().encode(rawText).length,
        bodyText: rawText,
        json: json === undefined ? null : json,
      },
      { 'X-Echo-Method': request.method || '' },
    )
  }

  if (path === '/api/login' && request.method === 'POST') {
    const json = parseJsonSafe(rawText) || {}
    const username = String(json.username || '')
    const password = String(json.password || '')
    if (!username) {
      return sendJson(400, { ok: false, error: 'username required' })
    }
    return sendJson(200, {
      ok: true,
      mocked: false,
      token: `demo-${username}-token`,
      user: { username },
      echoPasswordLength: password.length,
    })
  }

  if (path === '/api/slow' && request.method === 'GET') {
    const ms = Math.min(Math.max(Number(url.searchParams.get('ms') || 3000), 0), 20000)
    await new Promise((resolve) => setTimeout(resolve, ms))
    return sendJson(200, { ok: true, delayedMs: ms })
  }

  if (path === '/api/large' && request.method === 'GET') {
    const kb = Math.min(Math.max(Number(url.searchParams.get('kb') || 800), 1), 4096)
    const chunk = 'devpeek-test-large-'.repeat(32)
    const target = kb * 1024
    let body = ''
    while (body.length < target) body += chunk
    body = body.slice(0, target)
    return sendText(200, body, 'text/plain; charset=utf-8')
  }

  if (path.startsWith('/api/status/') && request.method === 'GET') {
    const code = Number(path.slice('/api/status/'.length))
    if (!Number.isInteger(code) || code < 100 || code > 599) {
      return sendJson(400, { ok: false, error: 'invalid status' })
    }
    return sendJson(code, { ok: code < 400, status: code })
  }

  if (path === '/api/upload' && request.method === 'POST') {
    return sendJson(200, {
      ok: true,
      contentType: request.headers.get('content-type') || '',
      bytes: new TextEncoder().encode(rawText).length,
    })
  }

  if (path === '/api/redirect' && request.method === 'GET') {
    return new Response(null, {
      status: 302,
      headers: withCors({ Location: safeRedirectTarget(url.searchParams.get('to')) }),
    })
  }

  if (path === '/api/set-cookie' && request.method === 'GET') {
    return sendJson(200, { ok: true, cookie: 'demo=1' }, {
      'Set-Cookie': 'devpeek_demo=1; Path=/; SameSite=Lax',
    })
  }

  if ((path === '/api/forward-a' || path === '/api/forward-b') && request.method === 'GET') {
    return sendJson(200, {
      ok: true,
      route: path,
      hint: path.endsWith('forward-a') ? 'prefix-match candidate' : 'same-host other path',
    })
  }

  return sendJson(404, { ok: false, error: 'not found', path })
}

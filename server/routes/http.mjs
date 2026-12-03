import {
  packCase,
  unpackCase,
  CRYPTO_CASES,
  packFormMultiRequest,
  packFormMultiResponse,
} from '../lib/demoCrypto.mjs'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Demo-Token',
  'Access-Control-Expose-Headers': 'X-Echo-Method, Set-Cookie',
}

function applyCors(res) {
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    res.setHeader(key, value)
  }
}

function sendJson(res, status, data, extraHeaders = {}) {
  applyCors(res)
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value)
  }
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

function sendText(res, status, body, contentType = 'text/plain; charset=utf-8') {
  applyCors(res)
  res.writeHead(status, { 'Content-Type': contentType })
  res.end(body)
}

async function readBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  return Buffer.concat(chunks)
}

function parseJsonSafe(buf) {
  if (!buf.length) return null
  try {
    return JSON.parse(buf.toString('utf8'))
  } catch {
    return undefined
  }
}

function pickHeaders(req) {
  const out = {}
  for (const [key, value] of Object.entries(req.headers)) {
    out[key] = value
  }
  return out
}

export async function handleHttp(req, res) {
  const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`)
  const path = url.pathname

  if (req.method === 'OPTIONS') {
    applyCors(res)
    res.writeHead(204)
    res.end()
    return
  }

  if (path === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'devpeek-test-api' })
    return
  }

  if (path === '/api/crypto/pack-form-multi' && req.method === 'POST') {
    const json = parseJsonSafe(await readBody(req)) || {}
    try {
      sendJson(res, 200, { ok: true, ciphers: packFormMultiRequest(json.plains || {}) })
    } catch (err) {
      sendJson(res, 500, { ok: false, error: String(err.message || err) })
    }
    return
  }

  if (path === '/api/transform/aes-form-multi' && req.method === 'POST') {
    await readBody(req)
    const responseCiphers = packFormMultiResponse()
    const out = new URLSearchParams()
    for (const [key, value] of Object.entries(responseCiphers)) {
      out.set(key, value)
    }
    out.set('ok', '1')
    sendText(res, 200, out.toString(), 'application/x-www-form-urlencoded; charset=utf-8')
    return
  }

  if (path === '/api/crypto/pack' && req.method === 'POST') {
    const json = parseJsonSafe(await readBody(req)) || {}
    const id = String(json.id || '')
    if (!CRYPTO_CASES[id]) {
      sendJson(res, 400, { ok: false, error: 'unknown crypto case', id })
      return
    }
    try {
      sendJson(res, 200, { ok: true, ...packCase(id, json.plain ?? 'hello-devpeek') })
    } catch (err) {
      sendJson(res, 500, { ok: false, error: String(err.message || err) })
    }
    return
  }

  if (path.startsWith('/api/transform/') && req.method === 'POST') {
    const id = path.slice('/api/transform/'.length)
    if (!CRYPTO_CASES[id]) {
      sendJson(res, 404, { ok: false, error: 'unknown transform case', id })
      return
    }
    const json = parseJsonSafe(await readBody(req)) || {}
    const cipher = String(json.data ?? '')
    try {
      const unpacked = unpackCase(id, cipher)
      sendJson(res, 200, {
        ok: true,
        id,
        algorithm: CRYPTO_CASES[id].algorithmId,
        received: cipher,
        reversible: unpacked.reversible,
        decrypted: unpacked.plain,
        decryptError: unpacked.error || undefined,
      })
    } catch (err) {
      sendJson(res, 400, {
        ok: false,
        id,
        received: cipher,
        error: String(err.message || err),
      })
    }
    return
  }

  if (path.startsWith('/api/response-shape/') && req.method === 'GET') {
    const shape = path.slice('/api/response-shape/'.length)
    const algo = String(url.searchParams.get('algo') || 'aes-gcm')
    const plain = String(url.searchParams.get('plain') || 'hello-devpeek').slice(0, 1024)
    if (!CRYPTO_CASES[algo] || !CRYPTO_CASES[algo].reversible) {
      sendJson(res, 400, { ok: false, error: 'algo must be a reversible crypto case', algo })
      return
    }
    try {
      if (shape === 'json') {
        const blob = JSON.stringify({ ok: true, msg: plain, user: 'alice' })
        const packed = packCase(algo, blob)
        sendText(res, 200, packed.cipher, 'text/plain; charset=utf-8')
        return
      }
      const packed = packCase(algo, plain)
      if (shape === 'field') {
        sendJson(res, 200, { ok: true, shape, algorithm: algo, data: packed.cipher })
        return
      }
      if (shape === 'nested') {
        sendJson(res, 200, { ok: true, shape, result: { data: packed.cipher } })
        return
      }
      if (shape === 'array') {
        sendJson(res, 200, { ok: true, list: [{ data: packed.cipher }] })
        return
      }
      if (shape === 'whole') {
        sendText(res, 200, packed.cipher, 'text/plain; charset=utf-8')
        return
      }
      if (shape === 'octet') {
        applyCors(res)
        res.writeHead(200, { 'Content-Type': 'application/octet-stream' })
        res.end(JSON.stringify({ ok: true, data: packed.cipher }))
        return
      }
      sendJson(res, 404, { ok: false, error: 'unknown response shape', shape })
    } catch (err) {
      sendJson(res, 500, { ok: false, error: String(err.message || err) })
    }
    return
  }

  if (path.startsWith('/api/response/') && req.method === 'GET') {
    const id = path.slice('/api/response/'.length)
    if (!CRYPTO_CASES[id] || !CRYPTO_CASES[id].reversible) {
      sendJson(res, 404, { ok: false, error: 'unknown response case', id })
      return
    }
    const plain = String(url.searchParams.get('plain') || 'hello-devpeek').slice(0, 1024)
    try {
      const packed = packCase(id, plain)
      sendJson(res, 200, {
        ok: true,
        id,
        algorithm: packed.algorithmId,
        data: packed.cipher,
      })
    } catch (err) {
      sendJson(res, 500, { ok: false, error: String(err.message || err) })
    }
    return
  }

  if (path === '/api/echo') {
    const raw = await readBody(req)
    const json = parseJsonSafe(raw)
    sendJson(
      res,
      200,
      {
        ok: true,
        method: req.method,
        path,
        query: Object.fromEntries(url.searchParams),
        headers: pickHeaders(req),
        contentType: req.headers['content-type'] || '',
        bodyBytes: raw.length,
        bodyText: raw.length ? raw.toString('utf8') : '',
        json: json === undefined ? null : json,
      },
      { 'X-Echo-Method': req.method || '' },
    )
    return
  }

  if (path === '/api/login' && req.method === 'POST') {
    const raw = await readBody(req)
    const json = parseJsonSafe(raw) || {}
    const username = String(json.username || '')
    const password = String(json.password || '')
    if (!username) {
      sendJson(res, 400, { ok: false, error: 'username required' })
      return
    }
    sendJson(res, 200, {
      ok: true,
      mocked: false,
      token: `demo-${username}-token`,
      user: { username },
      echoPasswordLength: password.length,
    })
    return
  }

  if (path === '/api/slow' && req.method === 'GET') {
    const ms = Math.min(Math.max(Number(url.searchParams.get('ms') || 3000), 0), 20000)
    await new Promise((resolve) => setTimeout(resolve, ms))
    sendJson(res, 200, { ok: true, delayedMs: ms })
    return
  }

  if (path === '/api/large' && req.method === 'GET') {
    const kb = Math.min(Math.max(Number(url.searchParams.get('kb') || 800), 1), 4096)
    const chunk = 'devpeek-test-large-'.repeat(32)
    const target = kb * 1024
    let body = ''
    while (body.length < target) body += chunk
    body = body.slice(0, target)
    sendText(res, 200, body, 'text/plain; charset=utf-8')
    return
  }

  if (path.startsWith('/api/status/') && req.method === 'GET') {
    const code = Number(path.slice('/api/status/'.length))
    if (!Number.isInteger(code) || code < 100 || code > 599) {
      sendJson(res, 400, { ok: false, error: 'invalid status' })
      return
    }
    sendJson(res, code, { ok: code < 400, status: code })
    return
  }

  if (path === '/api/upload' && req.method === 'POST') {
    const raw = await readBody(req)
    sendJson(res, 200, {
      ok: true,
      contentType: req.headers['content-type'] || '',
      bytes: raw.length,
    })
    return
  }

  if (path === '/api/redirect' && req.method === 'GET') {
    const to = url.searchParams.get('to') || '/api/echo?from=redirect'
    applyCors(res)
    res.writeHead(302, { Location: to })
    res.end()
    return
  }

  if (path === '/api/set-cookie' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, cookie: 'demo=1' }, {
      'Set-Cookie': 'devpeek_demo=1; Path=/; SameSite=Lax',
    })
    return
  }

  if ((path === '/api/forward-a' || path === '/api/forward-b') && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      route: path,
      hint: path.endsWith('forward-a') ? 'prefix-match candidate' : 'same-host other path',
    })
    return
  }

  sendJson(res, 404, { ok: false, error: 'not found', path })
}

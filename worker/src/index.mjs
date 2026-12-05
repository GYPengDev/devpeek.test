import { handleHttp } from './http.mjs'

function handleWs() {
  const pair = new WebSocketPair()
  const client = pair[0]
  const server = pair[1]
  server.accept()
  server.send(JSON.stringify({ type: 'hello', message: 'ws echo ready' }))
  server.addEventListener('message', (event) => {
    server.send(event.data)
  })
  return new Response(null, { status: 101, webSocket: client })
}

const MOUNT = '/playground'

function unmounted(pathname) {
  if (pathname === MOUNT) return '/'
  if (pathname.startsWith(`${MOUNT}/`)) return pathname.slice(MOUNT.length)
  return pathname
}

export default {
  async fetch(request) {
    const url = new URL(request.url)
    const path = unmounted(url.pathname)
    if (path === '/ws/echo') {
      if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
        return new Response('expected websocket', { status: 426 })
      }
      return handleWs()
    }
    if (path === url.pathname) return handleHttp(request)
    url.pathname = path
    return handleHttp(new Request(url, request))
  },
}

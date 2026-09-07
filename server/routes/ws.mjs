import { WebSocketServer } from 'ws'

export function attachWs(server) {
  const wss = new WebSocketServer({ noServer: true })

  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`)
    if (url.pathname !== '/ws/echo') {
      socket.destroy()
      return
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req)
    })
  })

  wss.on('connection', (ws) => {
    ws.send(JSON.stringify({ type: 'hello', message: 'ws echo ready' }))
    ws.on('message', (data, isBinary) => {
      if (isBinary) {
        ws.send(data, { binary: true })
        return
      }
      ws.send(String(data))
    })
  })
}

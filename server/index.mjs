import http from 'node:http'
import { handleHttp } from './routes/http.mjs'
import { attachWs } from './routes/ws.mjs'

const PORT = Number(process.env.DEVPEEK_TEST_API_PORT || 4177)
const HOST = process.env.DEVPEEK_TEST_API_HOST || '0.0.0.0'

const server = http.createServer((req, res) => {
  handleHttp(req, res).catch((err) => {
    console.error(err)
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ ok: false, error: String(err.message || err) }))
    }
  })
})

attachWs(server)

server.listen(PORT, HOST, () => {
  console.log(`[api] http://127.0.0.1:${PORT}  (LAN: http://<本机IP>:${PORT})`)
})

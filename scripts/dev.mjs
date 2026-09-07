import { spawn } from 'node:child_process'

const apiEnv = {
  ...process.env,
  NODE_OPTIONS: [process.env.NODE_OPTIONS, '--openssl-legacy-provider']
    .filter(Boolean)
    .join(' '),
}

const children = [
  spawn(process.execPath, ['server/index.mjs'], { stdio: 'inherit', env: apiEnv }),
  spawn(process.execPath, ['./node_modules/vite/bin/vite.js'], { stdio: 'inherit' }),
]

function shutdown() {
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM')
  }
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

for (const child of children) {
  child.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown()
      process.exit(code)
    }
  })
}

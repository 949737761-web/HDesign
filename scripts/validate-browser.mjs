// Run the same browser acceptance against a built local site and in Pages CI.
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const cli = fileURLToPath(new URL('../node_modules/@playwright/cli/playwright-cli.js', import.meta.url))
const vite = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const basePath = process.env.HDESIGN_BASE_PATH || '/'
const url = new URL(basePath, 'http://127.0.0.1:4179').href
const session = 'hdesign-ci-' + process.pid
const env = { ...process.env, PLAYWRIGHT_MCP_BROWSER: process.env.PLAYWRIGHT_MCP_BROWSER || 'chromium' }
mkdirSync(new URL('../output/playwright/', import.meta.url), { recursive: true })

async function command(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, { cwd: root, env, stdio: 'inherit' })
    child.on('error', reject)
    child.on('exit', code => code === 0 ? resolve() : reject(new Error('Browser command exited with ' + code)))
  })
}

const server = spawn(process.execPath, [vite, 'preview', '--host', '127.0.0.1', '--port', '4179', '--strictPort'], { cwd: root, env, stdio: 'inherit' })
let serverError
server.on('error', error => { serverError = error })
try {
  let ready = false
  for (let attempt = 0; attempt < 120; attempt++) {
    if (serverError) throw serverError
    if (server.exitCode !== null) throw new Error('Production preview exited before becoming ready')
    try { ready = (await fetch(url, { signal: AbortSignal.timeout(1000) })).ok } catch { /* Server is still starting. */ }
    if (ready) break
    await delay(500)
  }
  if (!ready) throw new Error('Production preview did not become ready at ' + url)
  await command([cli, '--session', session, 'open', url])
  for (const script of ['qa-home-parity-browser.js', 'qa-pages-deployment-browser.js', 'qa-create-static-forms-browser.js']) {
    await command([cli, '--session', session, 'goto', url])
    await command(['scripts/run-browser-qa.mjs', cli, session, 'scripts/' + script])
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  try { await command([cli, '--session', session, 'close']) } catch { process.exitCode = 1 }
  server.kill()
}

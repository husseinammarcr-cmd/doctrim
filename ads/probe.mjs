/**
 * Geometry probe: loads the ad page, seeks to given times and evaluates a JS
 * expression, printing the result. Used to verify layout by measurement
 * instead of by eye.
 *
 *   node ads/probe.mjs "4.5,12,15.5" "JSON.stringify(measure())"
 */
import { spawn } from 'node:child_process'
import path from 'node:path'

const times = (process.argv[2] || '4.5').split(',').map(Number)
const expr = process.argv[3] || "document.body.innerText.length"
const PORT = 9341
const CHROME = '/root/.hermes/tools/chromium-1248/chrome-linux64/chrome'
const PAGE = 'file://' + path.resolve(process.argv[4] || 'ads/doctrim-ad.html')
const VW = Number(process.argv[5] || 1920)
const VH = Number(process.argv[6] || 1080)

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--no-sandbox',
  '--disable-gpu', '--hide-scrollbars', `--window-size=${VW},${VH}`, 'about:blank'],
  { stdio: ['ignore', 'ignore', 'pipe'] })
chrome.stderr.on('data', () => {})
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let tabs
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); break } catch { await sleep(200) } }
const target = tabs.find((t) => t.type === 'page')
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r, { once: true }))
let id = 0
const pending = new Map()
ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } })
const send = (method, params = {}) => new Promise((res, rej) => {
  const mid = ++id
  pending.set(mid, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result)))
  ws.send(JSON.stringify({ id: mid, method, params }))
})
await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: VW, height: VH, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: PAGE })
await sleep(700)
await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true })
for (const t of times) {
  await send('Runtime.evaluate', { expression: `DT.setTime(${t})` })
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true })
  console.log(`t=${t}`, JSON.stringify(r.result.value))
}
ws.close(); chrome.kill('SIGTERM')

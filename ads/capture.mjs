/**
 * Frame-accurate capture of the DocTrim ad.
 *
 * Drives Chrome over CDP and calls DT.setTime(t) before every screenshot, so
 * the output is deterministic — no CSS animation timing, no dropped frames.
 *
 *   node ads/capture.mjs [--fps 30] [--from 0] [--to 44] [--out ads/frames]
 */
import { spawn } from 'node:child_process'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'

const arg = (name, def) => {
  const i = process.argv.indexOf('--' + name)
  return i > -1 ? process.argv[i + 1] : def
}
const FPS = Number(arg('fps', 30))
const FROM = Number(arg('from', 0))
const TO = Number(arg('to', 44))
const OUT = path.resolve(arg('out', 'ads/frames'))
const OFFSET = Number(arg('offset', 0))
const KEEP = process.argv.includes('--keep')
const PORT = Number(arg('port', 9333))
const VW = Number(arg('w', 1920))
const VH = Number(arg('h', 1080))
const CHROME = '/root/.hermes/tools/chromium-1248/chrome-linux64/chrome'
const PAGE = 'file://' + path.resolve(arg('page', 'ads/doctrim-ad.html'))

if (!KEEP) await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })

const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, '--no-sandbox', '--disable-gpu',
  '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${VW},${VH}`,
  '--disable-lcd-text', '--font-render-hinting=none', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] })
chrome.stderr.on('data', () => {})

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let tabs
for (let i = 0; i < 60; i++) {
  try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); break } catch { await sleep(200) }
}
if (!tabs) throw new Error('chrome did not start')
const target = tabs.find((t) => t.type === 'page')
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r, { once: true }))

let id = 0
const pending = new Map()
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id) }
})
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const mid = ++id
    pending.set(mid, (m) => (m.error ? reject(new Error(method + ': ' + m.error.message)) : resolve(m.result)))
    ws.send(JSON.stringify({ id: mid, method, params }))
  })

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: VW, height: VH, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: PAGE })
await sleep(700)
await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true })

const size = await send('Runtime.evaluate', {
  expression: "JSON.stringify([document.getElementById('stage').offsetWidth, document.getElementById('stage').offsetHeight, typeof window.DT])",
  returnByValue: true,
})
console.log('stage', size.result.value)

const total = Math.round((TO - FROM) * FPS)
let n = 0
const t0 = Date.now()
for (let f = 0; f < total; f++) {
  const t = FROM + f / FPS
  await send('Runtime.evaluate', { expression: `DT.setTime(${t.toFixed(4)})` })
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 94, captureBeyondViewport: false })
  await writeFile(path.join(OUT, `f${String(f + OFFSET).padStart(5, '0')}.jpg`), Buffer.from(shot.data, 'base64'))
  n++
  if (n % 150 === 0) {
    const el = (Date.now() - t0) / 1000
    console.log(`${n}/${total} frames · ${el.toFixed(1)}s · ${(n / el).toFixed(1)} fps · eta ${((total - n) / (n / el)).toFixed(0)}s`)
  }
}
console.log(`done ${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`)
ws.close()
chrome.kill('SIGTERM')

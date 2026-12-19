// Takes candidate screenshots of each website: node scripts/capture-sites.mjs <outDir> [name=url ...]
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const [out = 'shots', ...args] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--hide-scrollbars', '--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'],
})
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
for (const a of args) {
  const i = a.indexOf('=')
  const name = a.slice(0, i)
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900 })
  try {
    await page.goto(a.slice(i + 1), { waitUntil: 'load', timeout: 60000 })
    await sleep(12000)
    await page.screenshot({ path: path.join(out, `${name}-0.png`) })
    for (const n of [1, 2, 3]) {
      await page.mouse.move(720, 450)
      for (let k = 0; k < 8; k++) { await page.mouse.wheel({ deltaY: 140 }); await sleep(120) }
      await sleep(2500)
      await page.screenshot({ path: path.join(out, `${name}-${n}.png`) })
    }
    console.log('ok', name, await page.title())
  } catch (e) { console.log('FAIL', name, e.message) }
  await page.close()
}
await browser.close()

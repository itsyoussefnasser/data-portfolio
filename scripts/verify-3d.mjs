// Verify hero 3D scene, scroll drift, and card tilt
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const OUT = path.resolve(process.argv[2] ?? 'shots')
mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: 'new',
  args: ['--window-size=1280,900', '--hide-scrollbars'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 900 })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))

await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
await sleep(2500)

// 1) hero with 3D props
await page.screenshot({ path: path.join(OUT, 'D1-hero-3d.png') })
console.log('shot: D1-hero-3d')

// 2) mouse parallax: move cursor to corner, capture again
await page.mouse.move(150, 200)
await sleep(1200)
await page.screenshot({ path: path.join(OUT, 'D2-hero-parallax.png') })
console.log('shot: D2-hero-parallax')

// 3) scroll drift mid-hero
await page.evaluate(() => window.scrollTo(0, 450))
await sleep(1500)
await page.screenshot({ path: path.join(OUT, 'D3-hero-scrolled.png') })
console.log('shot: D3-hero-scrolled')

// 4) tilt: hover a skill card and read its transform
await page.evaluate(() => document.getElementById('skills').scrollIntoView())
await sleep(1800)
const card = await page.$('#skills .grid > div:first-child > div')
const box = await card.boundingBox()
await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2)
await sleep(900)
const transform = await page.evaluate(() => {
  const el = document.querySelector('#skills .grid > div:first-child > div')
  return getComputedStyle(el).transform
})
console.log('tilt transform:', transform)
await page.screenshot({ path: path.join(OUT, 'D4-tilt.png') })
console.log('shot: D4-tilt')

console.log('console errors:', errors.length ? errors : 'none')
await browser.close()

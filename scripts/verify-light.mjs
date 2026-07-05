// Visual verification of the light minimal redesign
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

const go = async (sel, name, offset = -60) => {
  await page.evaluate(
    (s, o) => {
      const el = document.querySelector(s)
      window.scrollTo(0, el ? el.offsetTop + o : 0)
    },
    sel,
    offset,
  )
  await sleep(1800)
  await page.screenshot({ path: path.join(OUT, name + '.png') })
  console.log('shot:', name)
}

await page.screenshot({ path: path.join(OUT, 'L1-hero.png') })
console.log('shot: L1-hero')
await go('#skills', 'L2-skills')
await go('#about', 'L3-about')
await go('#portfolio', 'L4-portfolio')
await go('#reviews', 'L5-reviews')
await go('#contact', 'L6-contact')
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await sleep(2000)
await page.screenshot({ path: path.join(OUT, 'L7-footer.png') })
console.log('shot: L7-footer')

console.log('console errors:', errors.length ? errors : 'none')
await browser.close()

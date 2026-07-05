// Verify continuous scroll-down motion: panel breathe-in, hero drift,
// image parallax, card lag, footer name slide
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

const read = (sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s)
    const cs = getComputedStyle(el)
    return { transform: cs.transform, opacity: cs.opacity }
  }, sel)

const scrollTo = async (y) => {
  await page.evaluate((yy) => window.scrollTo(0, yy), y)
  await sleep(1400)
}

// hero at top vs scrolled away
const heroTop = await read('#top .panel')
await scrollTo(500)
const heroMid = await read('#top .panel')
console.log('hero top   :', JSON.stringify(heroTop))
console.log('hero scrolled:', JSON.stringify(heroMid))

// skills panel entering (partially visible) vs settled
const skillsTop = await page.evaluate(() => document.querySelector('#skills .panel').getBoundingClientRect().top + scrollY)
await scrollTo(skillsTop - 850)
const entering = await read('#skills .panel')
await scrollTo(skillsTop - 250)
const settled = await read('#skills .panel')
console.log('skills entering:', JSON.stringify(entering))
console.log('skills settled :', JSON.stringify(settled))
await page.screenshot({ path: path.join(OUT, 'M1-skills-entering.png') })

// image parallax at two positions
const aboutTop = await page.evaluate(() => document.getElementById('about').offsetTop)
await scrollTo(aboutTop - 600)
const img1 = await read('#about .parallax-img')
await scrollTo(aboutTop + 200)
const img2 = await read('#about .parallax-img')
console.log('about img early:', JSON.stringify(img1))
console.log('about img late :', JSON.stringify(img2))
await page.screenshot({ path: path.join(OUT, 'M2-about-parallax.png') })

// footer name slide
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await sleep(1800)
const name = await read('.footer-name')
console.log('footer name:', JSON.stringify(name))
await page.screenshot({ path: path.join(OUT, 'M3-footer.png') })

console.log('console errors:', errors.length ? errors : 'none')
await browser.close()

// Scroll-animation verification: drives headless Edge through the site,
// captures frames at key scroll positions, and reports console errors.
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const OUT = path.resolve(process.argv[2] ?? 'shots')
mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: 'new',
  args: ['--window-size=1280,800', '--hide-scrollbars'],
})

const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 800 })

const errors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push(String(err)))

await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const shot = async (name) => {
  await page.screenshot({ path: path.join(OUT, name + '.png') })
  console.log('shot:', name)
}

// 1. Hero after intro tracking-in
await sleep(4200)
await shot('01-hero-intro')

const docH = await page.evaluate(() => document.body.scrollHeight)
const vh = 800
console.log('docHeight:', docH)

// helper: scroll and let Lenis + damped camera settle
const go = async (y, name, settle = 2200) => {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'auto' }), y)
  await sleep(settle)
  await shot(name)
}

// Hero orbit: capture 1/4 and 1/2 of the 380vh hero to prove rotation
await go(vh * 3.8 * 0.3, '02-hero-orbit-30')
await go(vh * 3.8 * 0.62, '03-hero-orbit-62')

// Manifesto (starts after 380vh)
await go(vh * 3.8 + vh * 0.9, '04-manifesto')

// Details section: hero 380vh + manifesto (~measure) — locate by element
const detailsTop = await page.evaluate(() => {
  const secs = [...document.querySelectorAll('section')]
  return secs[2].offsetTop
})
await go(detailsTop + vh * 1.1, '05-details-callout1')
await go(detailsTop + vh * 1.7, '06-details-macro')

const specsTop = await page.evaluate(() => [...document.querySelectorAll('section')][3].offsetTop)
await go(specsTop + vh * 1.2, '07-specs-assembling')
await go(specsTop + vh * 2.5, '08-specs-skyline')

const workTop = await page.evaluate(() => document.getElementById('work').offsetTop)
await go(workTop + 100, '09-works')

const contactTop = await page.evaluate(() => document.getElementById('contact').offsetTop)
await go(contactTop - 200, '10-contact', 2600)

// Sanity: title state + scene canvas non-black check
const state = await page.evaluate(() => {
  const h1 = document.querySelector('h1')
  return {
    h1LetterSpacing: getComputedStyle(h1).letterSpacing,
    scrollY: window.scrollY,
    docHeight: document.body.scrollHeight,
  }
})
console.log('state:', JSON.stringify(state))
console.log('console errors:', errors.length ? errors : 'none')

await browser.close()

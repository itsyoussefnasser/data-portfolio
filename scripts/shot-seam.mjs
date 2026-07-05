import puppeteer from 'puppeteer-core'
import path from 'node:path'

const OUT = process.argv[2]
const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: 'new',
  args: ['--window-size=1280,800', '--hide-scrollbars'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 800 })
await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
await sleep(1500)
await page.evaluate(() => window.scrollTo(0, document.getElementById('work').offsetTop - 100))
await sleep(2400)
await page.screenshot({ path: path.join(OUT, '11-seam-fixed.png') })
await browser.close()
console.log('done')

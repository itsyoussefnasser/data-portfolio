// Screenshots each section at desktop and phone width: node scripts/verify-sections.mjs <url> <outDir>
import puppeteer from 'puppeteer-core'
const [url, out] = process.argv.slice(2)
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--hide-scrollbars'],
})
await Promise.all([[1440, 900], [375, 812]].map(async ([width, height]) => {
  const page = await (await browser.createBrowserContext()).newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.setViewport({ width, height })
  await page.goto(url, { waitUntil: 'load' })
  await new Promise((r) => setTimeout(r, 2500))
  await page.screenshot({ path: `${out}/v${width}-hero.png` })
  const H = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < H; y += height * 0.7) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await new Promise((r) => setTimeout(r, 250))
  }
  await new Promise((r) => setTimeout(r, 1500))
  const info = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
    links: [...document.querySelectorAll('#full-stack a')].map((a) => a.href),
    nav: document.querySelector('nav').getBoundingClientRect().width,
  }))
  console.log(width, JSON.stringify(info), 'errors:', errors.length ? errors : 'none')
  for (const id of ['about', 'full-stack', 'data-analysis', 'skills', 'contact']) {
    const el = await page.$(`#${id}`)
    await el.screenshot({ path: `${out}/v${width}-${id}.png` })
  }
}))
await browser.close()

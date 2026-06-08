import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
// Hero screenshot (button)
await page.screenshot({ path: 'hero.png', clip: { x: 0, y: 0, width: 1440, height: 900 } })

// Scroll to mid-animation (receipt flying)
await page.evaluate(() => window.scrollTo(0, 1200))
await page.waitForTimeout(1000)
await page.screenshot({ path: 'mid.png' })

// Scroll to end of animation (receipt landed)
await page.evaluate(() => window.scrollTo(0, 1420))
await page.waitForTimeout(1000)
await page.screenshot({ path: 'end.png' })

console.log('errors:', errors.length ? errors : 'none')
await browser.close()

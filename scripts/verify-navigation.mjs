// Run with Playwright and a local preview (python3 scripts/serve-preview.py).
import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'

const site = process.env.SITE || 'http://127.0.0.1:5182/'
const pages = ['index.html', 'apps.html', 'gamesbio.html']
const menu = '#oneMusicNav .classy-menu'
const toggle = '#oneMusicNav .classy-navbar-toggler'
const category = '#oneMusicNav .classynav > ul > li > a[href="apps.html"]'
const destination = '#oneMusicNav .algorithms-dropdown a[href="apps.html"]'

async function checkNavigation(browser, mobile) {
  const page = await browser.newPage({
    viewport: mobile ? {width: 440, height: 862} : {width: 1440, height: 900},
    isMobile: mobile, hasTouch: mobile
  })
  page.setDefaultTimeout(10000)
  await page.route('**/*', route => route.request().resourceType() === 'media' ||
    !route.request().url().startsWith(site)
    ? route.abort() : route.continue())
  for (const file of pages) {
    await page.goto(new URL(file, site).href, {waitUntil: 'domcontentloaded'})
    await page.locator('.preloader').waitFor({state: 'hidden'})
    for (const y of [0, 800]) {
      await page.evaluate(top => window.scrollTo({top, behavior: 'instant'}), y)
      await page.locator('.is-sticky #oneMusicNav').waitFor({state: y ? 'visible' : 'hidden'})
      if (mobile) {
        await page.locator(toggle).tap()
        await page.waitForFunction(selector => document.querySelector(selector).getBoundingClientRect().left === 0, menu)
        // The clipped drawer still has a visible close button and the menu-on class.
        const fillsScreen = await page.locator(menu).evaluate(el => el.clientHeight >= document.documentElement.clientHeight - 1)
        assert.ok(fillsScreen, file + ' mobile menu clipped at scrollY=' + y)
        await page.locator(category + ' ~ .dd-trigger').tap()
        await page.locator(destination).tap({trial: true})
        await page.locator(category + ' ~ .dd-trigger').tap()
        await page.locator('.classycloseIcon').tap()
        await page.waitForFunction(selector => document.querySelector(selector).getBoundingClientRect().right <= 0, menu)
      } else {
        assert.equal(await page.locator(toggle).isVisible(), false)
        await page.locator(category).hover()
        await page.locator(destination).hover()
        await page.locator(destination).press('Escape')
        await page.locator(destination).waitFor({state: 'hidden'})
        await page.mouse.move(10, 500)
      }
    }
    console.log(browser.browserType().name(), mobile ? 'mobile' : 'desktop', file, 'passed')
  }
  await page.close()
}

for (const engine of [webkit, chromium]) {
  const browser = await engine.launch()
  try {
    await Promise.all([checkNavigation(browser, true), checkNavigation(browser, false)])
  } finally {
    await browser.close()
  }
}

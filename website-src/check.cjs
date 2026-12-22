// Run with Playwright against the same static directory used by Azure.
const { strict: assert } = require('node:assert')
const browsers = require(process.env.PLAYWRIGHT || 'playwright')
const base = process.env.BASE_URL || 'http://127.0.0.1:4175/'
const products = ['identity', 'messages', 'retail', 'garage']
async function checkShowcase(page, id) {
  const count = { identity: 10, garage: 7, retail: 4 }[id]
  if (!count) return
  const destination = id === 'retail' ? '#contact' : 'https://' + id + '.sankrav.com/'
  assert.equal(await page.locator('.actions .cta').getAttribute('href'), destination)
  assert.equal(await page.locator('.chapter').count(), 4)
  assert(await page.locator('.playback.stopped').isVisible(), 'Respect reduced motion')
  await page.locator('.chapter').nth(1).click()
  assert.equal(await page.locator('.scene[data-active]').getAttribute('data-scene'), '1')
  await page.locator('.view').click()
  const viewer = page.locator('dialog[open]')
  for (let i = 1; i <= count; i++) {
    assert.equal(await viewer.locator('small').innerText(), i + ' of ' + count)
    assert(await viewer.locator('img:visible').evaluate((img) => img.naturalWidth > 0))
    await viewer.locator('[data-step="1"]').click()
  }
  assert.equal(await viewer.locator('small').innerText(), '1 of ' + count)
  await page.keyboard.press('Escape')
  await viewer.waitFor({ state: 'hidden' })
}

async function check(engine) {
  const browser = await browsers[engine].launch()
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    page.on('requestfailed', (r) => {
      if (!r.failure()?.errorText.includes('ABORTED')) errors.push(r.url())
    })
    for (const id of ['', ...products, 'connections']) {
      const path = id ? id + '.html' : ''
      const resp = await page.goto(base + path)
      assert(resp.ok(), base + path)
      assert.equal(
        await page.locator('link[rel=canonical]').getAttribute('href'),
        'https://sankrav.com/' + path,
      )
      assert.equal(await page.locator('h1').count(), 1)
      assert.match(
        await page.locator('a.email').getAttribute('href'),
        /^mailto:contactus@sankrav\.com\?subject=/,
      )
      for (const width of [320, 390, 768, 1280, 1920]) {
        await page.setViewportSize({ width, height: width < 768 ? 844 : 900 })
        await page.evaluate(() => document.fonts.ready)
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          path + ' overflow ' + width,
        )
        assert(
          await page.evaluate(() => Array.from(document.images).every((i) => i.complete && i.naturalWidth)),
        )
        if (process.env.SCREENSHOTS && !id && [390, 1280].includes(width))
          await page.screenshot({ path: process.env.SCREENSHOTS + '/' + engine + width + '.png' })
      }
      if (id) {
        await checkShowcase(page, id)
        if (id === 'connections') assert.match(await page.locator('.crumb').innerText(), /Coming soon/)
        else assert.match(await page.locator('main').innerText(), /on its own/)
        for (const n of [2, 3, 1]) {
          await page.locator('.next').click()
          assert.equal(await page.locator('.count').textContent(), n + ' of 3')
        }
      } else {
        assert.equal(await page.locator('.blueprint a').count(), 4)
        for (const name of products) {
          await page.locator('.blueprint a[href="' + name + '.html"]').click()
          await page.waitForURL('**/' + name + '.html')
          await page.locator('.mast .brand').click()
          await page.waitForURL(base)
        }
        await page.locator('.menu summary').focus()
        await page.keyboard.press('Enter')
        assert(await page.locator('.drop').isVisible())
        await page.keyboard.press('Escape')
        assert(await page.locator('.drop').isHidden())
        await page.setViewportSize({ width: 390, height: 844 })
        await page.locator('.toggle').click()
        await page.locator('.menu summary').click()
        await page.locator('.drop a').first().click()
        await page.waitForURL('**/identity.html')
      }
      await page.locator('.touch').click()
      await page.waitForURL('**#contact')
    }
    assert.deepEqual(errors, [])
    console.log(
      engine,
      base,
      'passed all six pages, five widths, four map links, three galleries, menus, tours, and sales links',
    )
  } finally {
    await browser.close()
  }
}
check(process.env.ENGINE || 'chromium').catch((e) => {
  console.error(e)
  process.exitCode = 1
})

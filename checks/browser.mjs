import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch()
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.setDefaultTimeout(6000)
    await page.goto('http://127.0.0.1:8000/')
    const get = id => page.locator('#' + id)
    const click = id => get(id).click()
    const text = id => get(id).innerText()
    assert.equal(await text('counter'), '1 / 9')
    await click('next')
    assert.equal(await text('counter'), '2 / 9')
    await click('back')
    assert.equal(await text('counter'), '1 / 9')
    await get('mode').selectOption('binary')
    await get('values').fill('3, 1')
    await page.getByText('Load trace').click()
    assert.match(await text('error'), /ascending/)
    await get('mode').selectOption('squares')
    for (let i = 0; i < 5; i++) await click('next')
    assert.match(await text('note'), /0, 1, 4, 9, 36, 49/)
    await click('reset')
    assert.equal(await text('counter'), '1 / 6')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    assert.deepEqual(errors, [])
    console.log('Passed at width', width)
    await page.close()
  }
} finally {
  await browser.close()
}

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium, firefox, webkit } from 'playwright'

const items = JSON.parse(await readFile('catalog.json', 'utf8'))
assert.deepEqual(JSON.parse(await readFile('dist/catalog.json', 'utf8')), items)
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/'
try {
  for (const engine of [chromium, firefox, webkit]) {
    const browser = await engine.launch()
    try {
      const page = await browser.newPage()
      page.setDefaultTimeout(10000)
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(response.url())
      })
      await page.goto(url)
      await page.locator('.card-name').first().waitFor()
      assert.equal(
        await page.locator('.intro b').first().textContent(),
        items.length.toLocaleString('en'),
      )
      const catalogDownload = page.waitForEvent('download')
      await page.locator('footer a[download]').evaluate((el) => el.click())
      const download = await catalogDownload
      const data = JSON.parse(await readFile(await download.path(), 'utf8'))
      assert.deepEqual(
        data.map((row) => row.id),
        items.map((row) => row.id),
      )
      for (const item of [
        items.find((row) => !row.components?.length),
        items.find((row) => row.components?.length),
        items.find((row) => row.level === 3),
        items.at(-1),
      ]) {
        await page.goto(url + '#' + item.id)
        await page.locator('.inspector .tabs button').nth(1).click()
        await page.locator('.inspector .tabs .icon-btn').waitFor()
        const code = await page.locator('.inspector pre code').first().textContent()
        assert.ok(code.includes('export default function Motion'))
        if (item.components?.length) assert.ok(code.includes('@bingox/ui'))
        if (item.level === 3) {
          const exporting = page.waitForEvent('download')
          await page.locator('.inspector .tabs .icon-btn').click()
          const file = await exporting
          assert.match(file.suggestedFilename(), /^Motion.+\.tsx$/)
          assert.equal(await readFile(await file.path(), 'utf8'), code)
        }
        await page.keyboard.press('Escape')
        await page.locator('.inspector').waitFor({ state: 'hidden' })
      }
      await page.locator('.header button.language-picker').click()
      assert.equal(await page.locator('.intro h1').textContent(), '动效总览')
      assert.deepEqual(errors, [])
      console.log(engine.name(), 'catalog, example code, deep links and language passed')
    } finally {
      await browser.close()
    }
  }
} finally {
  await server.close()
}

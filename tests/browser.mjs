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
      const featured = page.locator('.section:first-of-type .card')
      const topics = ['Landing pages', 'Editing tools', 'Travel', 'Audio']
      const seen = new Set()
      const expected = items.map((item) => item.id).sort()
      const motionIds = (nodes) => nodes.map((node) => node.dataset.motion)
      for (const [index, topic] of topics.entries()) {
        assert.equal(await page.locator('.featured-topic').textContent(), topic)
        assert.equal(await page.locator('.page-index').textContent(), index + 1 + '/' + topics.length)
        const ids = await featured.evaluateAll(motionIds)
        assert.equal(ids.length, 6)
        for (const id of ids) {
          assert.ok(!seen.has(id), id)
          seen.add(id)
        }
        assert.deepEqual((await page.locator('.card').evaluateAll(motionIds)).sort(), expected)
        await page.locator('.swap-feature').click()
      }
      assert.equal(await page.locator('.featured-topic').textContent(), topics[0])
      const second = await featured.nth(1).getAttribute('data-motion')
      await featured.first().locator('.card-name').click()
      await page.locator('.inspector button[aria-label="Next"]').click()
      assert.equal(new URL(page.url()).hash, '#' + second)
      await page.keyboard.press('Escape')
      await page.locator('.inspector').waitFor({ state: 'hidden' })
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
      assert.equal(await page.locator('.featured-topic').textContent(), '产品首页')
      await page.goto(url + '?lang=zh&category=icon')
      assert.equal(await page.locator('.featured-topic').count(), 0)
      const cards = page.locator('.card')
      await cards.first().waitFor()
      const icons = items.filter((item) => item.category.startsWith('icon-'))
      assert.deepEqual(
        (await cards.evaluateAll((nodes) => nodes.map((n) => n.dataset.motion))).sort(),
        icons.map((item) => item.id).sort(),
      )
      const group = page.locator('aside .nav-group').filter({ hasText: '全部图标' })
      assert.equal(await group.locator('button').count(), 14)
      assert.equal(Number(await group.locator('small').first().textContent()), icons.length)
      await group.locator('button').filter({ hasText: '常用操作' }).click()
      assert.equal(new URL(page.url()).searchParams.get('category'), 'icon-actions')
      assert.equal(await cards.count(), icons.filter((item) => item.category === 'icon-actions').length)
      await page.locator('.card[data-motion="icon-copy-check"] .card-name').click()
      const stage = page.locator('.inspector svg.stage')
      await stage.waitFor()
      for (const size of [48, 40, 32, 24, 20, 16]) {
        await page
          .locator('.icon-size')
          .getByRole('button', { name: String(size), exact: true })
          .click()
        assert.ok(Math.abs((await stage.boundingBox()).width - size) < 0.1)
      }
      await page.locator('.inspector .tabs button').nth(1).click()
      const code = await page.locator('.inspector pre code').first().textContent()
      assert.match(code, /"scale": 0.5/)
      assert.ok(code.includes((await readFile('public/lucide-LICENSE.txt', 'utf8')).trim()))
      assert.ok(!code.includes('../motion/'))
      const pending = page.waitForEvent('download')
      await page.locator('.inspector .tabs .icon-btn').click()
      const file = await pending
      assert.equal(file.suggestedFilename(), 'MotionIconCopyCheck.tsx')
      assert.equal(await readFile(await file.path(), 'utf8'), code)
      assert.deepEqual(errors, [])
      console.log(engine.name(), 'catalog, featured sets, icons, export, deep links and language passed')
    } finally {
      await browser.close()
    }
  }
} finally {
  await server.close()
}

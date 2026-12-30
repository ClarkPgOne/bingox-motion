import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, rm, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { build, createServer } from 'vite'
import ts from 'typescript'

const catalog = JSON.parse(await readFile('catalog.json', 'utf8'))

test('Each catalog entry has one source file, usable defaults and searchable metadata', async () => {
  const files = await readdir('src/effects')
  const unique = new Set()
  assert.equal(
    new Set(catalog.map((it) => it.title)).size,
    catalog.length,
    'Each effect should have a distinct title',
  )
  for (const item of catalog) {
    assert.match(item.id, /^[a-z][a-z0-9-]*$/)
    assert.ok(!unique.has(item.id), 'Duplicate ID ' + item.id)
    unique.add(item.id)
    assert.ok(files.includes(item.id + (item.engine === 'CSS' ? '.tsx' : '.ts')), item.id)
    assert.ok(item.title && item.english && item.tags.length && item.description)
    assert.match(item.release, /^\d+\.\d+\.\d+$/)
    assert.ok(item.defaults.duration >= 300 && item.defaults.duration <= 20000)
    assert.match(item.defaults.color, /^#[\da-f]{6}$/i)
    assert.ok([1, 2, 3].includes(item.level))
  }
  assert.equal(files.length, unique.size)
})

// Detect cloned renderers even when their colors, copy, timing and random seeds changed.
// Distinct motion paths with similar screenshots still need a visual review.
function motionStructure(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/#[0-9a-fA-F]{3,8}/g, 'ink')
    .replace(/\b(?:\d*\.?\d+)(?:%|px|deg|cqw)?/g, '0')
    .replace(/('[^']*'|"[^"]*")/g, 'str')
    .replace(/>[a-zA-Z0-9][^<{}]*</g, '>str<')
    .match(/[a-zA-Z_$]+|\d+|[^\s]/g)
    ?.join(' ')
}

test('Cosmetic changes to the same renderer stay in one scene', async () => {
  const server = await loadServer()
  try {
    const { sceneKey } = await server.ssrLoadModule('/src/catalog.ts')
    const owners = new Map()
    for (const item of catalog) {
      const ext = item.engine === 'CSS' ? '.tsx' : '.ts'
      const source = await readFile('src/effects/' + item.id + ext, 'utf8')
      const signature = motionStructure(source)
      const owner = owners.get(signature)
      if (owner)
        assert.equal(sceneKey(item), sceneKey(owner), item.id + ' shares the renderer of ' + owner.id)
      else owners.set(signature, item)
    }
  } finally {
    await server.close()
  }
})

test('Bilingual metadata covers every animation and every variant', async () => {
  const server = await loadServer()
  try {
    const { items, titleFor, descriptionFor, catName, variantFor, search } =
      await server.ssrLoadModule('/src/catalog.ts')
    const { language } = await server.ssrLoadModule('/src/i18n/index.ts')
    assert.equal(language(), 'en')
    assert.equal(new Set(items.map((item) => titleFor(item))).size, items.length)
    for (const item of items) {
      assert.equal(titleFor(item), item.english)
      assert.equal(titleFor(item, 'zh'), item.title)
      assert.equal(descriptionFor(item, 'zh'), item.description)
      assert.notEqual(descriptionFor(item), item.english, item.id)
      assert.doesNotMatch(
        [titleFor(item), catName(item.category), descriptionFor(item), item.defaults.text].join(' '),
        /\p{Script=Han}/u,
        item.id,
      )
      if (item.variant) {
        assert.ok(variantFor(item), item.id)
        assert.equal(variantFor(item, 'zh'), item.variant)
      }
    }
    for (const item of items.slice(0, 10)) {
      assert.ok(search(item.english).some((match) => match.id === item.id))
    }
  } finally {
    await server.close()
  }
})

test('Every public scene, category and featured link resolves in the standalone gallery', async () => {
  const server = await loadServer()
  try {
    const { featureIds, featuredGroups, scenes, latestRelease, readLink, sceneKey } =
      await server.ssrLoadModule('/src/catalog.ts')
    const files = await readdir('src/effects')
    assert.equal(scenes.length, catalog.length)
    const icons = scenes.filter((item) => item.category.startsWith('icon-'))
    assert.equal(scenes.length, 680)
    assert.equal(icons.length, 200)
    assert.equal(new Set(icons.map((item) => item.category)).size, 13)
    assert.equal(new Set(scenes.map((item) => item.category)).size, 36)
    assert.equal(scenes.filter((item) => item.level === 3).length, 68)
    const descriptions = JSON.parse(await readFile('src/i18n/descriptions.json', 'utf8'))
    assert.deepEqual(
      Object.keys(descriptions).sort(),
      scenes.map((item) => item.family || item.id).sort(),
      'Descriptions must match the active catalog exactly',
    )
    for (const id of ['zoom', 'arc-gate-all', 'split-headline', 'scroll-tilt']) {
      assert.equal(readLink('#' + id), undefined, id)
    }
    assert.equal(new Set(featureIds).size, featureIds.length)
    assert.ok(catalog.some((item) => item.release === latestRelease))
    assert.equal(new Set(featuredGroups.map((group) => group.topic)).size, featuredGroups.length)
    for (const { topic, ids } of featuredGroups) {
      assert.equal(ids.length, 6, topic)
      const categories = new Set()
      for (const id of ids) {
        const link = readLink('#' + id)
        assert.ok(link, id)
        categories.add(link.item.category)
      }
      assert.ok(categories.size >= 3, topic)
    }
    for (const item of scenes) {
      assert.ok(files.includes(item.id + '.tsx'))
      assert.equal(item.engine, 'CSS')
      assert.ok(!['creative', 'particles', 'three'].includes(item.category))
      assert.equal(readLink('#' + item.id).item.id, item.id)
    }
    assert.equal(new Set(scenes.map(sceneKey)).size, catalog.length)
  } finally {
    await server.close()
  }
})

function loadServer() {
  return createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true },
    cacheDir: 'node_modules/.vite-tests',
    server: { middlewareMode: true, ws: false, watch: null },
    appType: 'custom',
  })
}

test('All exported examples compile independently using the BingoX compiler and TypeScript', async () => {
  const temp = await mkdtemp(resolve('.motion-test-'))
  const server = await loadServer()
  try {
    const { sourceFor, componentName, loadSceneSource } = await server.ssrLoadModule('/src/source.ts')
    // Bound compiler memory as the gallery grows. Keep the same diagnostics for every exported file.
    const notice = (await readFile('public/lucide-LICENSE.txt', 'utf8')).trim()
    const batchSize = 350
    for (let start = 0; start < catalog.length; start += batchSize) {
      const input = {}
      for (const item of catalog.slice(start, start + batchSize)) {
        const raw = await loadSceneSource(item)
        const source = sourceFor(item, { ...item.defaults, duration: 1820, color: '#1a76ff' }, raw)
        assert.doesNotMatch(source, /[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u, item.id)
        assert.ok(source.includes('"duration": 1820') && source.includes('#1a76ff'))
        if (item.category.startsWith('icon-')) {
          assert.ok(source.includes('const iconBase = '), item.id)
          assert.ok(!source.includes('../motion/'), item.id)
          assert.equal(source.includes(notice), raw.includes('adapted from Lucide'), item.id)
        }
        if (item.components?.length) {
          assert.ok(source.includes("from '@bingox/ui'"), item.id)
          assert.ok(source.includes('@bingox/ui/style.css?inline'), item.id)
          assert.ok(!source.includes('../motion/'), item.id)
          if (item.scrub) assert.ok(source.includes('data-scrub="' + item.scrub + '"'), item.id)
        }
        const file = resolve(temp, componentName(item) + '.tsx')
        await writeFile(file, source)
        input[item.id] = file
      }
      const compiler = ts.convertCompilerOptionsFromJson(
        JSON.parse(await readFile('tsconfig.json', 'utf8')).compilerOptions,
        process.cwd(),
      )
      const program = ts.createProgram(Object.values(input), compiler.options)
      const errors = ts.getPreEmitDiagnostics(program)
      assert.equal(
        errors.length,
        0,
        ts.formatDiagnosticsWithColorAndContext(errors.slice(0, 4), {
          getCanonicalFileName: (file) => file,
          getCurrentDirectory: () => process.cwd(),
          getNewLine: () => '\n',
        }),
      )
      await build({
        logLevel: 'error',
        build: { write: false, minify: false, rollupOptions: { input } },
      })
      console.log('Verified ' + (start + Object.keys(input).length) + ' standalone TSX components.')
    }
  } finally {
    await server.close()
    await rm(temp, { force: true, recursive: true })
  }
})

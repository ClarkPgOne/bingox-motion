import { defineConfig } from 'vite'
import bingox from '@bingox/vite-plugin'
import catalog from './catalog.json'

const scenes = new Map(catalog.map((item) => [item.id, item]))
const rowModules = new Map<string, string>()

export default defineConfig({
  base: './',
  // Keep the precompiled UI and the host on one BingoX reactive root during dev.
  resolve: { dedupe: ['bingox'] },
  optimizeDeps: { exclude: ['bingox', '@bingox/ui'] },
  build: {
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        // Fetch only visible categories, and keep downloadable source separate from playback.
        manualChunks(id) {
          if (id.endsWith('/catalog.json')) return 'motion-catalog'
          if (id.endsWith('/src/i18n/descriptions.json')) return 'motion-descriptions'
          if (rowModules.has(id)) return id.slice(1)
          const scene = id.match(/\/src\/effects\/([\w-]+)\.tsx?(?:\?|$)/)
          if (!scene) return
          const item = scenes.get(scene[1])
          if (!item) return
          const source = id.includes('?raw')
          if (['0.9.0', '0.10.0', '0.10.1', '0.10.2'].includes(item.release)) {
            return (source ? 'source-' : 'preview-') + item.category + '-' + item.release
          }
          if (source && item.category === 'creative') return 'source-creative-' + item.release
          return (source ? 'source-' : 'preview-') + item.category
        },
      },
    },
  },
  plugins: [
    bingox(),
    {
      name: 'motion-metadata',
      apply: 'build',
      resolveId(id) {
        if (id.startsWith('virtual:motion-rows-')) return '\0' + id.slice('virtual:'.length)
      },
      load(id) {
        return rowModules.get(id)
      },
      // Store repeated field names only once in the browser bundle.
      // The downloadable catalog and the dev server retain the original JSON.
      transform(_code, id) {
        if (!id.endsWith('/catalog.json')) return
        const keys = [...new Set(catalog.flatMap((item) => Object.keys(item)))].filter(
          (key) => key !== 'defaults',
        )
        const controls = [...new Set(catalog.flatMap((item) => Object.keys(item.defaults)))]
        const values = (fields: string[], entry: Record<string, unknown>) =>
          fields.map((field) => entry[field])
        const rows = catalog.map((item) => [...values(keys, item), ...values(controls, item.defaults)])
        // Bound the size of each static data module while retaining catalog order.
        rowModules.clear()
        const imports: string[] = []
        const parts: string[] = []
        for (let offset = 0; offset < rows.length; offset += 1200) {
          const name = 'motion-rows-' + parts.length
          const local = 'part' + parts.length
          rowModules.set(
            '\0' + name,
            'export default ' + JSON.stringify(rows.slice(offset, offset + 1200)),
          )
          imports.push('import ' + local + " from 'virtual:" + name + "'")
          parts.push(local)
        }
        return `
          ${imports.join('\n')}
          const fields = ${JSON.stringify(keys)}
          const controls = ${JSON.stringify(controls)}
          function read(fields, row, start) {
            const data = {}
            fields.forEach((key,i) => {
              if (row[start+i] != null) data[key] = row[start+i]
            })
            return data
          }
          export default [].concat(${parts.join(',')}).map(row => ({
            ...read(fields,row,0), defaults: read(controls,row,fields.length)
          }))
        `
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'catalog.json',
          source: JSON.stringify(catalog, null, 2),
        })
      },
    },
  ],
})

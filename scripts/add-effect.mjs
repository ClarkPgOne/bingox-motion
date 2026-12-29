import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'

const [id, category, title] = process.argv.slice(2)
const catalog = JSON.parse(await readFile('catalog.json', 'utf8'))
const { version } = JSON.parse(await readFile('package.json', 'utf8'))
const known = new Set(catalog.map((item) => item.category))
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id ?? '') || !known.has(category) || !title?.trim()) {
  console.error(
    '用法  npm run add:effect -- glow-dot loading 呼吸光点\n可选分类  ' + [...known].join('、'),
  )
  process.exit(1)
}
const path = 'src/effects/' + id + '.tsx'
if (
  catalog.some((item) => item.id === id) ||
  existsSync(path) ||
  existsSync('src/effects/' + id + '.ts')
) {
  console.error('该动效 ID 已经使用，请选择其他名称。')
  process.exit(1)
}
const template = `export const css = /* css */ \`
  .view { background: #eff5ff }
  i {
    width: 16cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--ink);
    animation: pulse var(--d) var(--ease) infinite;
  }
  @keyframes pulse {
    50% { transform: scale(1.3); opacity: 0.6 }
  }
\`

export function Scene() {
  return <i />
}
`
await writeFile(path, template, { flag: 'wx' })
catalog.push({
  id,
  category,
  release: version,
  title,
  tags: [title],
  description: '请补充动效原理和适用场景。',
  engine: 'CSS',
  level: 1,
  defaults: {
    duration: 1800,
    delay: 0,
    scale: 1,
    color: '#2563ff',
    easing: 'ease-in-out',
    trigger: 'loop',
  },
  english: id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' '),
})
await writeFile('catalog.json', JSON.stringify(catalog, null, 2) + '\n')
console.log('已创建 ' + path + '。请编辑示例与 catalog.json 中的说明，然后运行 npm test。')

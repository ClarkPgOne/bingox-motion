import data from '../catalog.json'
import sceneGroups from './sceneGroups.json'
import englishDescriptions from './i18n/descriptions.json'
import { language, t, type Locale } from './i18n'
import type { MotionOptions } from './motion/Player'

export const categories = [
  ['text', '文字动效', 'type'],
  ['button', '按钮动效', 'click'],
  ['card', '卡片动效', 'cards'],
  ['background', '背景动效', 'image'],
  ['loading', '加载动效', 'loader'],
  ['icon-actions', '常用操作', 'click'],
  ['icon-arrows', '方向导航', 'compass'],
  ['icon-files', '文件文档', 'folder'],
  ['icon-social', '社交通信', 'bell'],
  ['icon-media', '影音播放', 'play'],
  ['icon-devices', '设备科技', 'code'],
  ['icon-design', '设计编辑', 'magic'],
  ['icon-data', '数据布局', 'chart'],
  ['icon-shop', '商务支付', 'cards'],
  ['icon-travel', '地图出行', 'pointer'],
  ['icon-nature', '自然天气', 'image'],
  ['icon-life', '生活美食', 'smile'],
  ['icon-status', '状态安全', 'state'],
  ['form', '表单动效', 'form'],
  ['navigation', '导航动效', 'compass'],
  ['overlay', '弹层动效', 'popup'],
  ['list', '列表动效', 'list'],
  ['table', '表格动效', 'table'],
  ['feedback', '消息反馈', 'bell'],
  ['layout', '布局动效', 'layout'],
  ['pointer', '鼠标交互', 'pointer'],
  ['transition', '页面切换', 'swap'],
  ['scroll', '滚动动效', 'scroll'],
  ['drag', '拖拽动效', 'drag'],
  ['gesture', '移动端手势', 'gesture'],
  ['chart', '数据可视化', 'chart'],
  ['file', '文件操作', 'folder'],
  ['editor', '编辑器动效', 'code'],
  ['state', '状态动效', 'state'],
  ['ai', 'AI 交互', 'ai'],
  ['workflow', '工作流动效', 'flow'],
  ['creative', '创意特效', 'magic'],
  ['particles', '粒子特效', 'dots'],
  ['three', '3D 动效', 'box'],
] as const
export const iconCategories = [
  'icon-actions',
  'icon-arrows',
  'icon-files',
  'icon-social',
  'icon-media',
  'icon-devices',
  'icon-design',
  'icon-data',
  'icon-shop',
  'icon-travel',
  'icon-nature',
  'icon-life',
  'icon-status',
] as const
export const isIcon = (category: string) => category.startsWith('icon-')
export const sections = [
  ['基础动效', ['text', 'button', 'card', 'background', 'loading']],
  ['图标动效', iconCategories],
  ['组件交互', ['form', 'navigation', 'overlay', 'list', 'table', 'feedback', 'layout']],
  ['高级交互', ['pointer', 'transition', 'scroll', 'drag', 'gesture']],
  ['业务场景', ['chart', 'file', 'editor', 'state', 'ai', 'workflow']],
  ['创意视觉', ['creative', 'particles', 'three']],
] as const
const englishSections: Record<(typeof sections)[number][0], string> = {
  基础动效: 'Essentials',
  图标动效: 'Animated icons',
  组件交互: 'Components',
  高级交互: 'Interactions',
  业务场景: 'App scenarios',
  创意视觉: 'Creative visuals',
}
export const groupName = (title: keyof typeof englishSections, locale = language()) =>
  locale === 'zh' ? title : englishSections[title]
export function sectionName(category: string, locale = language()) {
  const match = sections.find(([, keys]) => keys.some((key) => key === category))
  return match ? groupName(match[0], locale) : ''
}

export interface Item {
  id: string
  category: (typeof categories)[number][0]
  title: string
  english: string
  tags: string[]
  description: string
  engine: 'CSS' | 'Canvas' | 'WebGL'
  release: string
  level: number
  components?: string[]
  family?: string
  variant?: string
  scrub?: 'x' | 'y'
  defaults: MotionOptions
}
export const items = data as Item[]
export const byId = new Map(items.map((item) => [item.id, item]))
export const releases = Array.from(new Set(items.map((it) => it.release))).sort((a, b) =>
  b.localeCompare(a, 'en', { numeric: true }),
)

export const latestRelease = releases[0]

/** A family owns its variant tabs. A scene may also collect similar examples from other releases. */
const familyKey = (item: Item) => item.family || item.id
const primary = new Map<string, string>()
for (const group of Object.values<string[][]>(sceneGroups).flat()) {
  for (const key of group) primary.set(key, group[0])
}
export const sceneKey = (item: Item) => primary.get(familyKey(item)) ?? familyKey(item)
const families = new Map<string, Item[]>()
const examples = new Map<string, Item[]>()
const firstRelease = new Map<string, string>()
for (const item of items) {
  const family = familyKey(item)
  const key = sceneKey(item)
  if (!families.has(family)) {
    families.set(family, [])
    if (!examples.has(key)) examples.set(key, [])
    const related = examples.get(key)!
    if (family === key) related.unshift(item)
    else related.push(item)
  }
  families.get(family)!.push(item)
  const first = firstRelease.get(key)
  if (!first || releases.indexOf(item.release) > releases.indexOf(first))
    firstRelease.set(key, item.release)
}
export const variantsFor = (item: Item) => families.get(familyKey(item))!
export const examplesFor = (item: Item) => examples.get(sceneKey(item))!
// The cover defines the one gallery category, including for presets once listed elsewhere.
export const sceneCategory = (item: Item) => examplesFor(item)[0].category
export const firstReleaseOf = (item: Item) => firstRelease.get(sceneKey(item))!
export const scenes = Array.from(examples.values(), ([cover]) => cover)

const browseOrder = scenes.concat(items.filter((item) => examplesFor(item)[0] !== item))

export function distinctScenes(matches: Item[]) {
  const seen = new Set<string>()
  return matches.filter((item) => {
    const key = sceneKey(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

// Search/filter implementations before grouping so a matching preset can be opened directly.
export function searchScenes(query: string, matches: (item: Item) => boolean = () => true) {
  const ranked = query.trim() ? search(query) : browseOrder
  return distinctScenes(ranked.filter(matches))
}

export const featuredGroups = [
  ['icon-quick-fan', 'icon-search', 'icon-folder', 'icon-flight', 'icon-play', 'icon-unlock'],
  ['shimmer', 'pulse-bars', 'press', 'lift', 'drifting-grid', 'eyes'],
  ['push', 'fade-up', 'neural-orb-bloom', 'float-label-grow', 'sprint-drop-movesnap', 'tab-focus-pulse'],
  [
    'suggest-method-fold',
    'stock-table-shake',
    'swipe-archive-leftwardsnap',
    'mail-arrival-fall',
    'confirm-panel-zoom',
    'chunk-transfer-bars',
  ],
  [
    'saving-toast-rise',
    'empty-space-fan',
    'split-pane-stretch',
    'peak-sessions-slice',
    'flow-approval-trace',
    'typewriter',
  ],
  ['bounce', 'ripple', 'expand', 'sunrise', 'cursor-ring', 'iris'],
  [
    'reading-progress',
    'answer-stream-type',
    'strength-bars-grow',
    'layer-index-sortsteps',
    'trail-path-push',
    'collab-caret-shift',
  ],
]
export const featureIds = featuredGroups.flat()
const englishCategories: Record<Item['category'], string> = {
  text: 'Text',
  button: 'Buttons',
  'icon-actions': 'Actions',
  'icon-arrows': 'Directions',
  'icon-files': 'Documents',
  'icon-social': 'Social',
  'icon-media': 'Media',
  'icon-devices': 'Devices',
  'icon-design': 'Design',
  'icon-data': 'Data',
  'icon-shop': 'Commerce',
  'icon-travel': 'Travel',
  'icon-nature': 'Nature',
  'icon-life': 'Lifestyle',
  'icon-status': 'Status & security',
  card: 'Cards',
  background: 'Backgrounds',
  loading: 'Loading',
  form: 'Forms',
  navigation: 'Navigation',
  overlay: 'Overlays',
  list: 'Lists',
  table: 'Tables',
  feedback: 'Feedback',
  layout: 'Layout',
  pointer: 'Pointer',
  transition: 'Page transitions',
  scroll: 'Scrolling',
  drag: 'Drag and drop',
  gesture: 'Touch gestures',
  chart: 'Data visualization',
  file: 'Files',
  editor: 'Editors',
  state: 'States',
  ai: 'AI interactions',
  workflow: 'Workflows',
  creative: 'Creative effects',
  particles: 'Particles',
  three: '3D',
}
export function catName(category: string, locale = language()) {
  const match = categories.find((c) => c[0] === category)
  return match ? (locale === 'zh' ? match[1] : englishCategories[match[0]]) : ''
}

const descriptions: Record<string, string> = englishDescriptions
export const titleFor = (item: Item, locale = language()) =>
  locale === 'zh' ? item.title : item.english
export function sceneTitleFor(item: Item, locale = language()) {
  const title = titleFor(item, locale)
  return item.family ? title.split(' · ')[0] : title
}
export function variantFor(item: Item, locale = language()) {
  return locale === 'zh' ? (item.variant ?? '') : (item.english.split(' · ')[1] ?? '')
}
export function descriptionFor(item: Item, locale: Locale = language()) {
  return locale === 'zh' ? item.description : (descriptions[item.family || item.id] ?? item.english)
}
export const levels = ['all', 'basic', 'intermediate', 'advanced'] as const
export const triggers = { loop: 'loop', hover: 'hover', click: 'click', scroll: 'scroll' } as const
export const easings = {
  linear: 'linear',
  'ease-in-out': 'easeInOut',
  'ease-in': 'easeIn',
  'ease-out': 'easeOut',
} as const

// Index both languages once. Switching the interface never changes a search result.
const searchIndex = items.map((item) => {
  const haystack = [
    ...(sceneCategory(item) === item.category
      ? []
      : [catName(sceneCategory(item), 'zh'), catName(sceneCategory(item), 'en')]),
    item.title,
    item.english,
    item.id,
    item.category,
    catName(item.category, 'zh'),
    catName(item.category, 'en'),
    sectionName(item.category, 'zh'),
    sectionName(item.category, 'en'),
    ...(item.components?.length ? ['BingoX UI', ...item.components] : []),
    item.description,
    descriptionFor(item, 'en'),
    ...item.tags,
    item.engine,
    t(levels[item.level], 'en'),
    t(levels[item.level], 'zh'),
    t(triggers[item.defaults.trigger], 'en'),
    t(triggers[item.defaults.trigger], 'zh'),
  ]
    .join(' ')
    .toLowerCase()
  return { item, haystack }
})
export function search(query: string) {
  const exact = query.trim().toLowerCase()
  const tokens = exact.split(/[\s，。,+/]+/).filter(Boolean)
  if (!tokens.length) return items
  return searchIndex
    .map(({ item, haystack }) => {
      if (
        item.id === exact ||
        item.title.toLowerCase() === exact ||
        item.english.toLowerCase() === exact
      )
        return { item, score: Infinity }
      let score = 0
      for (const token of tokens) {
        if (haystack.includes(token))
          score +=
            item.title.toLowerCase() === token
              ? 24
              : item.title.includes(token) || item.english.toLowerCase().includes(token)
                ? 12
                : 6
        else {
          if (!/^[\u4e00-\u9fff]{4,}$/.test(token)) return { item, score: 0 }
          let hits = 0
          for (let i = 0; i < token.length - 1; i++) if (haystack.includes(token.slice(i, i + 2))) hits++
          if (hits < Math.max(1, Math.floor(token.length / 5))) return { item, score: 0 }
          score += hits
        }
      }
      return { item, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item)
}

export function readLink(hash: string) {
  const [id, query] = hash.slice(1).split('?')
  const item = byId.get(id)
  if (!item) return
  const params = new URLSearchParams(query)
  const values = { ...item.defaults }
  for (const [name, min, max] of [
    ['duration', 300, 20000],
    ['delay', 0, 3000],
    ['scale', 0.5, 1.5],
  ] as const) {
    const n = Number(params.get(name))
    if (params.has(name) && n >= min && n <= max) values[name] = n
  }
  if (values.text !== undefined && params.has('text')) {
    const word = params
      .get('text')
      ?.replace(/[\u0000-\u001f]/g, '')
      .trim()
    values.text = word ? Array.from(word).slice(0, 12).join('') : item.defaults.text
  }
  const color = params.get('color') || ''
  if (/^#[a-f\d]{6}$/i.test(color)) values.color = color
  const trigger = params.get('trigger') as MotionOptions['trigger']
  const easing = params.get('easing') as MotionOptions['easing']
  if (Object.hasOwn(triggers, trigger)) values.trigger = trigger
  if (Object.hasOwn(easings, easing)) values.easing = easing
  return { item, values }
}
export function shareUrl(item: Item, values: MotionOptions) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(values)) {
    if (value !== item.defaults[key as keyof MotionOptions]) params.set(key, String(value))
  }
  const url = new URL(location.href)
  url.searchParams.set('lang', language())
  url.hash = item.id + (params.size ? '?' + params : '')
  return url.href
}

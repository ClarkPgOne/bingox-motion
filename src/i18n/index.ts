import { signal } from 'bingox'
import { messages } from './messages'

export type Locale = 'en' | 'zh'
export type Message = keyof typeof messages
const storageKey = 'bx-language'

function initialLanguage(): Locale {
  if (typeof window === 'undefined') return 'en'
  const shared = new URLSearchParams(location.search).get('lang')
  if (shared === 'zh' || shared === 'en') return shared
  try {
    return localStorage.getItem(storageKey) === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

const current = signal<Locale>(initialLanguage())
export const language = () => current.value
export const t = (key: Message, locale = language()) => messages[key][locale === 'zh' ? 1 : 0]

function updateDocument() {
  document.documentElement.lang = language() === 'zh' ? 'zh-CN' : 'en'
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta'))
}

if (typeof document !== 'undefined') updateDocument()

export function setLanguage(locale: Locale) {
  current.value = locale
  updateDocument()
  try {
    localStorage.setItem(storageKey, locale)
  } catch {
    // Private browsing may disable storage.
  }
  const url = new URL(location.href)
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', locale)
    history.replaceState(history.state, '', url)
  }
}

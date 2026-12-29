import { items, catName, descriptionFor, variantFor } from './catalog'
import { language } from './i18n'

export function download(filename: string, text: string, type = 'text/plain;charset=utf-8') {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type }))
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}

// Keep the public catalog.json stable for tools. Build a localized copy only on request.
export function downloadCatalog(event: MouseEvent) {
  if (language() === 'zh') return
  event.preventDefault()
  const entries = items.map((item) => ({
    ...item,
    title: item.english,
    description: descriptionFor(item, 'en'),
    variant: item.variant ? variantFor(item, 'en') : undefined,
    tags: [
      ...new Set([
        ...item.english.split(' · '),
        catName(item.category, 'en'),
        ...(item.components ?? []),
        ...item.tags.filter((tag) => !/\p{Script=Han}/u.test(tag)),
      ]),
    ],
  }))
  download('catalog.en.json', JSON.stringify(entries, null, 2), 'application/json')
}

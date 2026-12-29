import { Language } from './Language'
import { downloadCatalog } from './download'
import { language, t } from './i18n'
import { For, derived, effect, onCleanup } from 'bingox'
import { Select } from '@bingox/ui'
import { Flight } from './Flight'
import { Icon } from './Icon'
import { GalleryPlayer } from './GalleryPlayer'
import {
  byId,
  titleFor,
  descriptionFor,
  groupName,
  categories,
  isIcon,
  sections,
  catName,
  featuredGroups,
  latestRelease,
  releases,
  items,
  levels,
  readLink,
  scenes,
  sceneKey,
  sceneCategory,
  firstReleaseOf,
  sceneTitleFor,
  searchScenes,
  distinctScenes,
  type Item,
} from './catalog'
import { Detail, Guide } from './Detail'

function stored(key: string) {
  try {
    return localStorage.getItem('bx-' + key)
  } catch {
    return null
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem('bx-' + key, value)
  } catch {
    /* Private browsing may disable storage. */
  }
}
function favorites() {
  return (stored('favorites') || '').split(',').filter((id) => byId.has(id))
}

// Observe the whole grid once. A card owns its scene only near the viewport.
const previews = new WeakMap<Element, (visible: boolean) => void>()
const viewport = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) previews.get(entry.target)?.(entry.isIntersecting)
  },
  { rootMargin: '360px' },
)

function Preview(props: { item: Item; paused: boolean }) {
  let ready = false
  function watch(el: HTMLDivElement) {
    previews.set(el, (visible) => {
      ready = visible
    })
    viewport.observe(el)
    onCleanup(() => {
      viewport.unobserve(el)
      previews.delete(el)
    })
  }
  const options = { ...props.item.defaults, trigger: 'loop' as const }
  return (
    <div class="preview" ref={watch} aria-hidden="true" inert={true}>
      {ready && <GalleryPlayer item={props.item} options={options} paused={props.paused} thumbnail />}
      <span class="enlarge">
        <Icon name="expand" size={16} />
      </span>
    </div>
  )
}
function Card(props: {
  item: Item
  showPreset: boolean
  paused: boolean
  saved: boolean
  star: () => void
  open: () => void
}) {
  const label = (locale = language()) =>
    props.showPreset ? titleFor(props.item, locale) : sceneTitleFor(props.item, locale)
  return (
    <article class="card" data-scene={sceneKey(props.item)} data-motion={props.item.id}>
      <div class="caption">
        <button class="card-name" onClick={() => props.open()} title={descriptionFor(props.item)}>
          <strong>{label()}</strong>
          {language() === 'zh' && <span lang="en">{label('en')}</span>}
        </button>
        <button
          class={props.saved ? 'icon-btn star saved' : 'icon-btn star'}
          aria-label={
            (props.saved ? t('removeFavorite') : t('favorite')) +
            (language() === 'en' ? ' ' : '') +
            label()
          }
          title={props.saved ? t('removeFavorite') : t('addFavorite')}
          aria-pressed={String(props.saved)}
          onClick={() => props.star()}
        >
          <Icon name="star" filled={props.saved} size={18} />
        </button>
      </div>
      <div class="open-preview" onClick={() => props.open()}>
        <Preview item={props.item} paused={props.paused} />
      </div>
      <p class="list-description">{descriptionFor(props.item)}</p>
    </article>
  )
}

// Preserve the parent site's base path on embedded and local mirrors.
const frameworkURL = /\/motion\/(?:index\.html)?$/.test(location.pathname)
  ? '../'
  : location.hostname === 'motion.bingox.tech'
    ? 'https://bingox.tech/'
    : 'https://github.com/ClarkPgOne/bingox'
type Group = { key: string; title: string; entries: Item[] }
const menuGroups = sections
  .map(([title, keys]) => ({
    title,
    entries: keys
      .filter((key) => scenes.some((item) => item.category === key))
      .map((key) => categories.find(([id]) => id === key)!),
  }))
  .filter((group) => group.entries.length)
const counts = new Map(categories.map(([id]) => [id, scenes.filter((it) => it.category === id).length]))
const iconCount = scenes.filter((item) => isIcon(item.category)).length
const componentNames = Array.from(new Set(items.flatMap((item) => item.components || []))).sort()
const latestCount = scenes.filter((item) => firstReleaseOf(item) === latestRelease).length

function groupResults(results: Item[], grouped: boolean, heading: string, batch: number): Group[] {
  if (!grouped) return [{ key: 'results', title: heading, entries: results }]
  const selected = featuredGroups[batch].map((id) => byId.get(id)!).filter(Boolean)
  const featured = new Set(selected.map(sceneKey))
  return [
    { key: 'featured', title: t('featured'), entries: selected },
    ...categories
      .map(([key]) => ({
        key,
        title: catName(key),
        entries: results.filter((item) => item.category === key && !featured.has(sceneKey(item))),
      }))
      .filter((g) => g.entries.length),
  ]
}

export default function App() {
  const requested = new URLSearchParams(location.search).get('category')
  let category: string =
    requested === 'icon'
      ? 'icon'
      : (categories.find(([key]) => key === requested && counts.get(key))?.[0] ?? 'overview')
  let batch = 0
  let expanded = false
  let saved = favorites()
  const savedScenes = derived(() => new Map(saved.map((id) => [sceneKey(byId.get(id)!), id] as const)))
  let query = ''
  let component = ''
  let engine = ''
  let difficulty = 0
  let release = ''
  let filterOpen = false
  let list = stored('view') === 'list'
  let dark = stored('theme') === 'dark'
  let guide = ''
  let sidebar = false
  let compactSearch = false
  let showTop = false
  let detail = readLink(location.hash)
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  let autoplay = stored('autoplay') !== 'off' && !preference.matches
  const refs = {} as { input: HTMLInputElement; filter: HTMLDivElement; menu: HTMLDialogElement }
  const title = derived(() =>
    category === 'overview'
      ? t('overview')
      : category === 'favorites'
        ? t('favorites')
        : category === 'icon'
          ? groupName('图标动效')
          : catName(category),
  )
  const inSearch = derived(() => query.trim().length > 0)
  const filtered = derived(() => Boolean(engine || difficulty || release || component))
  const groups = derived(() => {
    const results = searchScenes(
      query,
      (item) =>
        (category === 'overview' ||
          (category === 'favorites'
            ? saved.includes(item.id)
            : category === 'icon'
              ? isIcon(sceneCategory(item))
              : sceneCategory(item) === category)) &&
        (!release || (firstReleaseOf(item) === release && item.release === release)) &&
        (!engine || item.engine === engine) &&
        (!component ||
          (component === '*' ? !!item.components?.length : !!item.components?.includes(component))) &&
        (!difficulty || item.level === difficulty),
    )
    const resultsByGroup = groupResults(
      results,
      category === 'overview' && !inSearch && !filtered,
      inSearch
        ? t('searchResults')
        : filtered
          ? t('filterResults')
          : category === 'favorites'
            ? t('saved')
            : t('allMotion'),
      batch,
    )
    // Open the most recently saved preset for each scene, unless a query/filter selected a specific match.
    if (inSearch || filtered || !saved.length) return resultsByGroup
    return resultsByGroup.map((group) => ({
      ...group,
      entries: group.entries.map((item) => {
        const id = savedScenes.get(sceneKey(item))
        return id ? byId.get(id)! : item
      }),
    }))
  })
  const suspended = derived(() => !autoplay || !!detail || !!guide || sidebar)
  effect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    save('theme', dark ? 'dark' : 'light')
  })
  effect(() => {
    document.title = (detail ? titleFor(detail.item) : title) + ' · BingoX Motion'
    document.documentElement.classList.toggle('locked', !!detail || sidebar || !!guide)
  })
  function star(id: string) {
    saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]
    save('favorites', saved.join(','))
  }
  function clearFilters() {
    engine = ''
    component = ''
    difficulty = 0
    release = ''
  }
  function go(section: string) {
    compactSearch = false
    category = section
    const url = new URL(location.href)
    if (section === 'icon' || categories.some(([key]) => key === section))
      url.searchParams.set('category', section)
    else url.searchParams.delete('category')
    history.replaceState(history.state, '', url)
    clearFilters()
    query = ''
    filterOpen = false
    if (sidebar) refs.menu.close()
    window.scrollTo(0, 0)
  }
  function focusSearch() {
    if (detail || guide || sidebar) return
    compactSearch = true
    requestAnimationFrame(() => {
      refs.input.focus()
      refs.input.select()
    })
  }
  function keydown(event: KeyboardEvent) {
    if (detail || guide || sidebar) return
    if (
      ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') ||
      (event.key === '/' && event.target !== refs.input)
    ) {
      event.preventDefault()
      focusSearch()
    }
    if (event.key === 'Escape') {
      if (filterOpen) filterOpen = false
      else {
        compactSearch = false
        query = ''
        refs.input.blur()
      }
    }
  }
  function clickAway(event: Event) {
    if (!refs.filter.contains(event.target as Node)) filterOpen = false
  }
  function updateScroll() {
    showTop = window.scrollY > 480
  }
  function syncHash() {
    detail = readLink(location.hash)
    if (!detail) expanded = false
  }
  function adapt() {
    autoplay = !preference.matches && stored('autoplay') !== 'off'
  }
  function open(id: string) {
    const url = '#' + id
    if (detail) history.replaceState(history.state, '', url)
    else history.pushState({ motion: true }, '', url)
    syncHash()
  }
  function close() {
    if (history.state?.motion) history.back()
    else {
      history.replaceState(null, '', location.pathname + location.search)
      syncHash()
    }
  }
  window.addEventListener('keydown', keydown)
  window.addEventListener('hashchange', syncHash)
  window.addEventListener('scroll', updateScroll)
  document.addEventListener('pointerdown', clickAway)
  preference.addEventListener('change', adapt)
  onCleanup(() => {
    window.removeEventListener('keydown', keydown)
    window.removeEventListener('hashchange', syncHash)
    window.removeEventListener('scroll', updateScroll)
    document.removeEventListener('pointerdown', clickAway)
    preference.removeEventListener('change', adapt)
  })
  function Navigation() {
    return (
      <nav class="side-nav" aria-label={t('directory')}>
        <button class={category === 'overview' ? 'chosen' : ''} onClick={() => go('overview')}>
          <Icon name="grid" />
          {t('overview')}
        </button>
        <button class={category === 'favorites' ? 'chosen' : ''} onClick={() => go('favorites')}>
          <Icon name="star" />
          {t('favorites')}
          <small>{savedScenes.size}</small>
        </button>
        <hr />
        {menuGroups.map(({ title: groupTitle, entries }) => (
          <details open class="nav-group">
            <summary>
              {groupName(groupTitle)}
              <Icon name="down" size={14} />
            </summary>
            {groupTitle === '图标动效' && (
              <button class={category === 'icon' ? 'chosen' : ''} onClick={() => go('icon')}>
                <Icon name="grid" />
                {t('allIcons')}
                <small>{iconCount}</small>
              </button>
            )}
            {entries.map(([id, , icon]) => (
              <button class={category === id ? 'chosen' : ''} onClick={() => go(id)}>
                <Icon name={icon} />
                {catName(id)}
                <small>{counts.get(id)}</small>
              </button>
            ))}
          </details>
        ))}
        <hr />
        <div class="side-links">
          <button
            onClick={() => {
              if (sidebar) refs.menu.close()
              guide = 'usage'
            }}
          >
            <Icon name="book" />
            {t('guide')}
          </button>
          <a href={frameworkURL} target="_blank" rel="noopener noreferrer">
            <Icon name="code" />
            {t('framework')}
            <Icon name="external" size={15} />
          </a>
        </div>
      </nav>
    )
  }

  return (
    <div class="shell">
      <header class={compactSearch ? 'header searching' : 'header'}>
        <button
          class="icon-btn menu-btn"
          aria-label={t('openMenu')}
          onClick={() => {
            sidebar = true
            refs.menu.showModal()
          }}
        >
          <Icon name="menu" size={21} />
        </button>
        <button class="brand" onClick={() => go('overview')} aria-label={t('home')}>
          <img src={dark ? './mark-inverse.svg' : './mark.svg'} width="33" height="33" alt="" />
          BingoX Motion
        </button>
        <div class="search">
          <Icon name="search" size={19} />
          <input
            aria-label={t('search')}
            placeholder={t('placeholder')}
            ref={(el) => (refs.input = el)}
            value={query}
            onInput={(e) => {
              query = e.currentTarget.value
              window.scrollTo(0, 0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.currentTarget.blur()
                compactSearch = false
              }
            }}
          />
          {query.length > 0 ? (
            <button
              class="icon-btn"
              aria-label={t('clearSearch')}
              onClick={() => {
                query = ''
                refs.input.focus()
              }}
            >
              <Icon name="close" size={15} />
            </button>
          ) : (
            <kbd>⌘ K</kbd>
          )}
        </div>
        <button class="icon-btn search-btn" aria-label={t('openSearch')} onClick={focusSearch}>
          <Icon name="search" size={20} />
        </button>
        <button
          class="cancel-search"
          onClick={() => {
            compactSearch = false
            query = ''
          }}
        >
          {t('cancel')}
        </button>
        <nav class="top-nav" aria-label={t('siteNav')}>
          <button class="current" onClick={() => go('overview')}>
            {t('library')}
          </button>
          <button onClick={() => (guide = 'usage')}>{t('guide')}</button>
          <button onClick={() => (guide = 'contribute')}>{t('contribute')}</button>
        </nav>
        <div class="tools">
          <Language />
          <a
            class="icon-btn"
            href="https://github.com/ClarkPgOne/bingox-motion"
            title={t('githubTitle')}
            aria-label={t('githubLabel')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" filled={true} size={21} />
          </a>
          <button
            class="icon-btn"
            aria-label={t('theme')}
            title={dark ? t('light') : t('dark')}
            onClick={() => (dark = !dark)}
          >
            <Icon name={dark ? 'sun' : 'moon'} size={20} />
          </button>
        </div>
      </header>
      <aside>
        <Navigation />
      </aside>
      <dialog
        class="mobile-menu"
        ref={(el) => (refs.menu = el)}
        onClose={() => (sidebar = false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) refs.menu.close()
        }}
      >
        <Navigation />
        <button
          class="mobile-help"
          onClick={() => {
            refs.menu.close()
            guide = 'contribute'
          }}
        >
          {t('contribute')}
        </button>
      </dialog>

      <main class="main">
        <div class="intro">
          <div>
            <h1>{title}</h1>
            <p>
              {category === 'overview' ? (
                <span>
                  {t('explore')}
                  <b>{scenes.length.toLocaleString(language())}</b>
                  {t('intro')}
                  <span class="capabilities">{t('capabilities')}</span>
                  <button
                    class="release-link"
                    aria-pressed={String(!!release)}
                    onClick={() => {
                      const enable = !release
                      clearFilters()
                      query = ''
                      release = enable ? latestRelease : ''
                    }}
                  >
                    {release
                      ? t('backAll')
                      : t('newPrefix') + latestCount.toLocaleString(language()) + t('newSuffix')}{' '}
                    <Icon name="right" size={13} />
                  </button>
                </span>
              ) : category === 'favorites' ? (
                t('savedLocal')
              ) : (
                <span>
                  {t('total')}
                  <b>
                    {category === 'icon'
                      ? iconCount
                      : scenes.filter((item) => item.category === category).length}
                  </b>
                  {category === 'icon' || isIcon(category) ? t('iconIntro') : t('categoryIntro')}
                </span>
              )}
            </p>
          </div>
          <Flight paused={suspended} />
        </div>
        <div class="active-query">
          {inSearch && (
            <button onClick={() => (query = '')}>
              {query}
              <Icon name="close" size={14} />
            </button>
          )}
        </div>
        <div class="toolbar">
          <h2>
            {groups[0].key === 'featured' && <Icon name="spark" filled={true} size={21} />}
            {groups[0].title}
            {groups[0].key === 'featured' && (
              <button
                class="swap-feature"
                title={t('nextGroup')}
                aria-label={t('nextGroup')}
                onClick={() => (batch = (batch + 1) % featuredGroups.length)}
              >
                <Icon name="swap" size={15} />
                <span>{t('shuffle')}</span>
                <span class="page-index">
                  {batch + 1}/{featuredGroups.length}
                </span>
              </button>
            )}
            {groups[0].key !== 'featured' && <small>{groups[0].entries.length}</small>}
          </h2>
          <div class="actions">
            <button
              class="auto"
              aria-label={t('auto')}
              role="switch"
              aria-checked={String(autoplay)}
              title={autoplay ? t('pauseAll') : t('playAll')}
              onClick={() => {
                autoplay = !autoplay
                save('autoplay', autoplay ? 'on' : 'off')
              }}
            >
              {t('auto')}
              <span />
            </button>
            <div class="filter" ref={(el) => (refs.filter = el)}>
              <button
                class={filtered || filterOpen ? 'outline on' : 'outline'}
                aria-expanded={String(filterOpen)}
                onClick={() => (filterOpen = !filterOpen)}
              >
                <Icon name="filter" size={16} />
                {t('filter')}
                {filtered && <i />}
              </button>
              {filterOpen && (
                <div class="popover">
                  <div>
                    <strong>{t('filterMotion')}</strong>
                    <button class="link" onClick={clearFilters}>
                      {t('reset')}
                    </button>
                  </div>
                  <p>{t('engine')}</p>
                  <div>
                    {['', ...new Set(items.map((item) => item.engine))].map((x) => (
                      <button class={engine === x ? 'on' : ''} onClick={() => (engine = x)}>
                        {x || t('all')}
                      </button>
                    ))}
                  </div>
                  <p>{t('difficulty')}</p>
                  <div>
                    {levels
                      .slice(0, 1 + Math.max(...items.map((item) => item.level)))
                      .map((name, index) => (
                        <button
                          class={difficulty === index ? 'on' : ''}
                          onClick={() => (difficulty = index)}
                        >
                          {t(name)}
                        </button>
                      ))}
                  </div>
                  <span class="select-row">
                    {t('release')}
                    <Select
                      label={t('release')}
                      bind:value={release}
                      options={[
                        { value: '', label: t('allVersions') },
                        ...releases.map((version) => ({
                          value: version,
                          label: 'v' + version + (version === latestRelease ? t('latest') : ''),
                        })),
                      ]}
                    />
                  </span>
                  <span class="select-row">
                    BingoX UI
                    <Select
                      label={t('component')}
                      bind:value={component}
                      options={[
                        { value: '', label: t('allMotion') },
                        { value: '*', label: t('uiExamples') },
                        ...componentNames.map((name) => ({ value: name, label: name })),
                      ]}
                    />
                  </span>
                  <button class="primary" onClick={() => (filterOpen = false)}>
                    {t('results')}
                  </button>
                </div>
              )}
            </div>
            <div class="segmented">
              <button
                class={!list ? 'selected' : ''}
                title={t('grid')}
                aria-label={t('grid')}
                aria-pressed={String(!list)}
                onClick={() => {
                  list = false
                  save('view', 'grid')
                }}
              >
                <Icon name="grid" size={16} />
              </button>
              <button
                class={list ? 'selected' : ''}
                title={t('list')}
                aria-label={t('list')}
                aria-pressed={String(list)}
                onClick={() => {
                  list = true
                  save('view', 'list')
                }}
              >
                <Icon name="list" size={17} />
              </button>
            </div>
          </div>
        </div>

        <For each={groups} by={(group) => group.key}>
          {(group, index) => (
            <section class="section">
              {index() > 0 && (
                <h2>
                  {group().title}
                  <small>{group().entries.length}</small>
                </h2>
              )}
              <div
                class={
                  list
                    ? 'gallery rows'
                    : group().entries.every((item) => isIcon(item.category))
                      ? 'gallery icon-grid'
                      : 'gallery'
                }
              >
                <For each={group().entries} by={(item) => item.id}>
                  {(entry) => (
                    <Card
                      item={entry()}
                      showPreset={inSearch || category === 'favorites'}
                      paused={suspended}
                      saved={saved.includes(entry().id)}
                      open={() => open(entry().id)}
                      star={() => star(entry().id)}
                    />
                  )}
                </For>
              </div>
            </section>
          )}
        </For>
        {groups[0].entries.length === 0 && (
          <div class="empty">
            <Icon name={category === 'favorites' ? 'star' : 'search'} size={36} />
            <h2>{category === 'favorites' && !saved.length ? t('emptyFavorites') : t('emptySearch')}</h2>
            <p>{category === 'favorites' && !saved.length ? t('starHint') : t('emptyHint')}</p>
            <button class="outline" onClick={() => go('overview')}>
              {t('browse')}
            </button>
          </div>
        )}
        <footer>
          <span>BingoX Motion · v{latestRelease}</span>
          <a download="catalog.json" href="./catalog.json" onClick={downloadCatalog}>
            {t('catalog')} <Icon name="download" size={14} />
          </a>
          <button onClick={() => (guide = 'contribute')}>{t('contribute')}</button>
        </footer>
      </main>
      {showTop && (
        <button
          class="back-top"
          title={t('toTop')}
          aria-label={t('toTop')}
          onClick={() => window.scrollTo(0, 0)}
        >
          <Icon name="up" size={19} />
        </button>
      )}
      {guide && <Guide page={guide} close={() => (guide = '')} />}
      <For each={detail ? [detail] : []} by={(entry) => entry.item.id}>
        {(current) => (
          <Detail
            entry={current()}
            select={open}
            expanded={expanded}
            toggleSize={() => (expanded = !expanded)}
            close={close}
            star={() => star(current().item.id)}
            saved={saved.includes(current().item.id)}
            autoplay={autoplay}
            canNavigate={groups.length > 1 || groups[0].entries.length > 1}
            navigate={(step) => {
              const [first] = groups
              // Keep the creative collection together when the highlights are a selection from it.
              const creative =
                first.key === 'featured' && first.entries.every((it) => sceneCategory(it) === 'creative')
                  ? scenes.filter((item) => item.category === 'creative')
                  : []
              const all = distinctScenes([...creative, ...groups.flatMap((g) => g.entries)])
              const at = all.findIndex((other) => sceneKey(other) === sceneKey(current().item))
              if (all.length) open(all[(Math.max(0, at) + step + all.length) % all.length].id)
            }}
          />
        )}
      </For>
    </div>
  )
}

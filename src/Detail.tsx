import { iconSize } from './motion/icon'
import { Language } from './Language'
import { download, downloadCatalog } from './download'
import { language, t } from './i18n'
import { Select, Tabs } from '@bingox/ui'
import '@bingox/ui/style.css'
import { derived, onCleanup } from 'bingox'
import type { MotionOptions } from './motion/Player'
import { Icon } from './Icon'
import {
  type Item,
  isIcon,
  examplesFor,
  variantsFor,
  sceneTitleFor,
  byId,
  catName,
  descriptionFor,
  titleFor,
  variantFor,
  easings,
  levels,
  shareUrl,
  triggers,
} from './catalog'
import { GalleryPlayer } from './GalleryPlayer'
import { componentName, sourceFor, loadSceneSource } from './source'

function showModal(el: HTMLDialogElement) {
  const before = document.activeElement
  queueMicrotask(() => {
    if (el.isConnected) el.showModal()
  })
  onCleanup(() => {
    if (el.open) el.close()
    if (before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true })
  })
}
const hints = { loop: 'loop', hover: 'hoverHint', click: 'clickHint', scroll: 'scrollHint' } as const
type DetailProps = {
  select: (id: string) => void
  entry: { item: Item; values: MotionOptions }
  expanded: boolean
  toggleSize: () => void
  saved: boolean
  autoplay: boolean
  close: () => void
  star: () => void
  canNavigate: boolean
  navigate: (step: number) => void
}
export function Detail(props: DetailProps) {
  const item = props.entry.item
  const siblings = variantsFor(item)
  const examples = examplesFor(item)
  function pickVariant(title: string) {
    const selected = siblings.find((e) => variantFor(e) === title)
    if (selected && selected.id !== item.id) props.select(selected.id)
  }
  const interactive =
    item.category === 'creative' ||
    item.category === 'pointer' ||
    (item.category === 'three' && item.release !== '0.1.0' && item.engine !== 'CSS')
  let options = { ...props.entry.values }
  let paused = !props.autoplay
  let restart = 0
  let code = false
  let message: 'linkCopied' | 'codeCopied' | 'copyFailed' | '' = ''
  const timer = { id: 0 }
  let scene = ''
  let failed = false
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  async function loadCode() {
    failed = false
    try {
      const raw = await loadSceneSource(item)
      if (!controller.signal.aborted) scene = raw
    } catch {
      if (!controller.signal.aborted) failed = true
    }
  }
  void loadCode()
  const source = derived(() => (scene ? sourceFor(item, options, scene) : ''))
  function change(patch: Partial<MotionOptions>) {
    options = { ...options, ...patch }
  }
  async function copy(text: string, kind: 'linkCopied' | 'codeCopied') {
    try {
      await navigator.clipboard.writeText(text)
      message = kind
    } catch {
      const field = document.createElement('textarea')
      field.value = text
      document.querySelector('dialog[open]')?.append(field)
      field.select()
      const success = document.execCommand('copy')
      field.remove()
      message = success ? kind : 'copyFailed'
    }
    clearTimeout(timer.id)
    timer.id = window.setTimeout(() => (message = ''), 2200)
  }
  onCleanup(() => clearTimeout(timer.id))
  return (
    <dialog
      class={props.expanded ? 'modal inspector immersive' : 'modal inspector'}
      ref={showModal}
      aria-label={titleFor(item)}
      onCancel={(e: Event) => {
        e.preventDefault()
        if (props.expanded) props.toggleSize()
        else props.close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) props.close()
      }}
    >
      <div class="modal-content">
        <div class="modal-title">
          <h2>
            {item.variant ? (
              <>
                {titleFor(item).split(' · ')[0]}
                <span class="variant-title">{' · ' + variantFor(item)}</span>
              </>
            ) : (
              titleFor(item)
            )}
          </h2>
          {language() === 'zh' && (
            <span class="latin" lang="en">
              {item.english}
            </span>
          )}
          <div class="modal-actions">
            <Language />
            {!code && (
              <button
                class="icon-btn"
                aria-label={props.expanded ? t('exitFull') : t('full')}
                title={props.expanded ? t('exitEsc') : t('full')}
                onClick={() => props.toggleSize()}
              >
                <Icon name={props.expanded ? 'reduce' : 'expand'} />
              </button>
            )}
            <button
              class={props.saved ? 'icon-btn saved' : 'icon-btn'}
              aria-label={t('favorite')}
              aria-pressed={String(props.saved)}
              title={props.saved ? t('removeFavorite') : t('addFavorite')}
              onClick={() => props.star()}
            >
              <Icon name="star" filled={props.saved} />
            </button>
            <button
              class="icon-btn"
              aria-label={t('share')}
              title={t('shareHint')}
              onClick={() => copy(shareUrl(item, options), 'linkCopied')}
            >
              <Icon name="link" />
            </button>
            <span class="line" />
            <button
              class="icon-btn"
              title={t('close')}
              aria-label={t('close')}
              onClick={() => props.close()}
            >
              <Icon name="close" size={21} />
            </button>
          </div>
        </div>
        <div class="workbench">
          <div class="demo">
            <div class="tabs">
              <button class={!code ? 'current' : ''} onClick={() => (code = false)}>
                {t('preview')}
              </button>
              <button class={code ? 'current' : ''} onClick={() => (code = true)}>
                {t('code')}
              </button>
              {code && !!source && (
                <button
                  class="icon-btn"
                  aria-label={t('download')}
                  title={t('download')}
                  onClick={() => download(componentName(item) + '.tsx', source)}
                >
                  <Icon name="download" />
                </button>
              )}
            </div>
            <div
              class={interactive && options.trigger !== 'scroll' ? 'demo-body interactive' : 'demo-body'}
            >
              {code ? (
                <pre tabindex="0">
                  <code>{source || (failed ? t('readError') : t('reading'))}</code>
                </pre>
              ) : (
                <GalleryPlayer
                  item={item}
                  label={titleFor(item)}
                  options={options}
                  paused={paused}
                  restart={restart}
                />
              )}
            </div>
            <div class="playback">
              {code ? (
                <span>
                  {componentName(item)}.tsx · {(new Blob([source]).size / 1024).toFixed(1)}{' '}
                  {t('sourceSize')}
                </span>
              ) : (
                <div class="inline">
                  <button
                    class="icon-btn"
                    aria-label={paused ? t('play') : t('pause')}
                    title={paused ? t('play') : t('pause')}
                    onClick={() => (paused = !paused)}
                  >
                    <Icon name={paused ? 'play' : 'pause'} filled={true} size={16} />
                  </button>
                  <button
                    class="icon-btn"
                    aria-label={t('replay')}
                    title={t('replay')}
                    onClick={() => {
                      restart++
                      paused = false
                    }}
                  >
                    <Icon name="reload" size={16} />
                  </button>
                  <span>
                    {paused
                      ? t('paused')
                      : item.scrub && options.trigger === 'loop'
                        ? item.scrub === 'x'
                          ? t('dragX')
                          : t('dragY')
                        : interactive && options.trigger === 'loop'
                          ? item.category === 'creative'
                            ? t('interact')
                            : t('move')
                          : t(hints[options.trigger])}
                  </span>
                </div>
              )}
              <div class="inline">
                <button
                  class="icon-btn"
                  aria-label={t('previous')}
                  title={t('prevAnimation')}
                  disabled={!props.canNavigate}
                  onClick={() => props.navigate(-1)}
                >
                  <Icon name="left" size={16} />
                </button>
                <button
                  class="icon-btn"
                  aria-label={t('next')}
                  title={t('nextAnimation')}
                  disabled={!props.canNavigate}
                  onClick={() => props.navigate(1)}
                >
                  <Icon name="right" size={16} />
                </button>
              </div>
            </div>
            {siblings.length > 1 && (
              <div class="scene-variants">
                <Tabs
                  items={siblings.map((e) => variantFor(e))}
                  label={t('variations')}
                  value={variantFor(item)}
                  onUpdateValue={pickVariant}
                />
              </div>
            )}
            <p>{descriptionFor(item)}</p>
            <div class="tags">
              <span>{catName(item.category)}</span>
              <span>{item.engine}</span>
              {!!item.components?.length && <span>BingoX UI · {item.components.join(' / ')}</span>}
              <span>{t(levels[item.level])}</span>
              <span>{t('reduced')}</span>
              {!!item.components?.length && (
                <a class="ui-package" href="./bingox-ui-0.1.0.tgz" download="bingox-ui-0.1.0.tgz">
                  {t('uiDownload')}
                </a>
              )}
            </div>
          </div>
          <div class="inspector-pane">
            <div class="param-title">
              <strong>{t('parameters')}</strong>
              <button
                class="link"
                onClick={() => {
                  options = { ...item.defaults }
                  restart++
                }}
              >
                {t('reset')}
              </button>
            </div>
            {examples.length > 1 && (
              <div class="select-row scene-examples">
                {t('sceneExample')}
                <Select
                  label={t('sceneExample')}
                  options={examples.map((example) => ({
                    value: example.id,
                    label: sceneTitleFor(example),
                  }))}
                  value={siblings[0].id}
                  onUpdateValue={(id) => {
                    if (id !== siblings[0].id) props.select(id)
                  }}
                />
              </div>
            )}
            <div class="select-row">
              {t('trigger')}
              <Select
                label={t('trigger')}
                options={Object.entries(triggers).map(([value, key]) => ({ value, label: t(key) }))}
                value={options.trigger}
                onUpdateValue={(value) => change({ trigger: value as MotionOptions['trigger'] })}
              />
            </div>
            {options.text !== undefined && (
              <label>
                {t('customText')}
                <input
                  class="custom-text"
                  type="text"
                  aria-label={t('customText')}
                  value={options.text}
                  maxlength={12}
                  placeholder="BingoX"
                  onInput={(e) => change({ text: e.currentTarget.value })}
                />
              </label>
            )}
            <label class="slider">
              <span>
                {t('duration')}
                <output>{options.duration} ms</output>
              </span>
              <input
                disabled={options.trigger === 'scroll'}
                aria-label={t('duration')}
                type="range"
                min="300"
                max={Math.min(
                  20000,
                  Math.max(6000, item.defaults.duration * 1.5, props.entry.values.duration),
                )}
                step="50"
                value={options.duration}
                onInput={(e) => change({ duration: +e.currentTarget.value })}
              />
            </label>
            <label class="slider">
              <span>
                {t('delay')}
                <output>{options.delay} ms</output>
              </span>
              <input
                disabled={options.trigger === 'scroll'}
                aria-label={t('delay')}
                type="range"
                min="0"
                max="3000"
                step="50"
                value={options.delay}
                onInput={(e) => change({ delay: +e.currentTarget.value })}
              />
            </label>
            {isIcon(item.category) ? (
              <div class="icon-size" role="group" aria-label={t('iconSize')}>
                {t('iconSize')}
                <div class="segmented">
                  {[16, 20, 24, 32, 40, 48].map((size) => (
                    <button
                      class={options.scale * iconSize === size ? 'selected' : ''}
                      aria-pressed={String(options.scale * iconSize === size)}
                      onClick={() => change({ scale: size / iconSize })}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <label class="slider">
                <span>
                  {t('scale')}
                  <output>{Math.round(options.scale * 100)}%</output>
                </span>
                <input
                  aria-label={t('scale')}
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.01"
                  value={options.scale}
                  onInput={(e) => change({ scale: +e.currentTarget.value })}
                />
              </label>
            )}
            <div class="select-row">
              {t('easing')}
              <Select
                label={t('easing')}
                disabled={item.id === 'typewriter'}
                options={Object.entries(easings).map(([value, key]) => ({ value, label: t(key) }))}
                value={options.easing}
                onUpdateValue={(value) => change({ easing: value as MotionOptions['easing'] })}
              />
            </div>
            <label>
              {t('color')}
              <span class="color">
                <input
                  aria-label={t('color')}
                  type="color"
                  value={options.color}
                  onInput={(e) => change({ color: e.currentTarget.value })}
                />
                {options.color.toUpperCase()}
              </span>
            </label>
            <button
              class="primary"
              disabled={!failed && !source}
              onClick={() => (failed ? loadCode() : copy(source, 'codeCopied'))}
            >
              <Icon name="copy" size={16} />
              {failed ? t('retryCode') : t('copyCode')}
            </button>
          </div>
        </div>
        <div role="status" class={message ? 'toast visible' : 'toast'}>
          {message && t(message)}
        </div>
      </div>
    </dialog>
  )
}

export function Guide(props: { page: string; close: () => void }) {
  const usage = props.page === 'usage'
  let sampleFailed = false
  async function saveSample() {
    sampleFailed = false
    const item = byId.get('shimmer')!
    try {
      download('MotionShimmer.tsx', sourceFor(item, item.defaults, await loadSceneSource(item)))
    } catch {
      sampleFailed = true
    }
  }
  return (
    <dialog
      class="modal guide"
      aria-label={usage ? t('guide') : t('contribute')}
      ref={showModal}
      onCancel={(e: Event) => {
        e.preventDefault()
        props.close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) props.close()
      }}
    >
      <div class="modal-content">
        <div class="modal-title">
          <h2>{usage ? t('guide') : t('contribute')}</h2>
          <Language />
          <button class="icon-btn" onClick={() => props.close()} aria-label={t('close')}>
            <Icon name="close" size={21} />
          </button>
        </div>
        {usage ? (
          <div class="prose">
            <h3>{t('findAnimation')}</h3>
            <p>{t('guideSearch')}</p>
            <h3>{t('uiTitle')}</h3>
            <p>{t('guideExamples')}</p>
            <p>
              {t('guideInstall')}
              <code>npm install ./bingox-ui-0.1.0.tgz</code>
              {t('guideStyles')}
            </p>
            <a class="link" href="./bingox-ui-0.1.0.tgz" download="bingox-ui-0.1.0.tgz">
              {t('downloadPackage')}
            </a>
            <h3>{t('tune')}</h3>
            <p>{t('guideTune')}</p>
            <h3>{t('useTitle')}</h3>
            <p>{t('guideUse')}</p>
            <pre>
              {
                'import MotionShimmer from "./MotionShimmer"\n\nexport function Hero() {\n  return <MotionShimmer />\n}'
              }
            </pre>
            <p>{t('guideRuntime')}</p>
            <a class="link" href="./catalog.json" download="catalog.json" onClick={downloadCatalog}>
              <Icon name="download" size={16} />
              {t('downloadCatalog')}
            </a>
          </div>
        ) : (
          <div class="prose">
            <h3>{t('newExample')}</h3>
            <p>{t('contributeFiles')}</p>
            <pre>{'src/effects/shimmer.tsx\nsrc/motion/dom.ts\ncatalog.json'}</pre>
            <h3>{t('metadata')}</h3>
            <p>{t('contributeCatalog')}</p>
            <p>
              {t('scaffold')}
              <code>npm run add:effect -- glow-dot loading "{t('scaffoldTitle')}"</code>
              {t('scaffoldEnd')}
            </p>
            <h3>{t('testTitle')}</h3>
            <p>{t('guideTest')}</p>
            <button class="link" onClick={saveSample}>
              <Icon name="download" size={16} />
              {sampleFailed ? t('retrySample') : t('downloadSample')}
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}

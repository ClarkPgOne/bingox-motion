import { onCleanup } from 'bingox'
import uiTheme from '@bingox/ui/style.css?inline'

// UI CSS must live inside this player's shadow root, never in the host document.
export const uiBase =
  uiTheme +
  /* css */ `
  .view {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--ink) 8%, white),
      color-mix(in srgb, var(--ink) 24%, white)
    );
  }
  .view:has(.night) {
    background: radial-gradient(
      ellipse at 36% 0%,
      color-mix(in srgb, var(--ink) 32%, #0d1130),
      #090d20 83%
    );
  }
  .stage {
    --bx-primary: var(--ink);
    --bx-control: 34px;
    --bx-radius: 10px;
    --accent: var(--ink);
    --soft: color-mix(in srgb, var(--ink) 11%, white);
    --inktext: color-mix(in srgb, var(--ink) 77%, #11162a);
    --fg: #172037;
    --dim: #6e7a94;
    --paper: #ffffff;
    --border: #e7eaf3;
    --bx-low: #f4f6fb;
    --bx-success: #088961;
    --bx-info: #236de1;
    --bx-danger: #d64061;
    position: absolute;
    left: 50%;
    top: 50%;
    width: 360px;
    height: 200px;
    margin: -100px 0 0 -180px;
    display: grid;
    place-items: center;
    font:
      500 14px/1.35 -apple-system,
      BlinkMacSystemFont,
      'PingFang SC',
      Arial,
      sans-serif;
    isolation: isolate;
    transform: scale(var(--fit, 1));
    color: var(--fg);
  }
  .stage.night {
    --fg: #f5f7ff;
    --dim: #a0afca;
    --paper: #181f39;
    --soft: color-mix(in srgb, var(--ink) 18%, #1d2440);
    --inktext: color-mix(in srgb, var(--ink) 46%, white);
    --border: #343d5a;
    --bx-low: #232c49;
    --bx-success: #5bdfb4;
    --bx-info: #75afff;
    --bx-danger: #ff85a1;
  }
  .stage[data-bx-theme] {
    --bx-bg: var(--paper);
    --bx-text: var(--fg);
    --bx-muted: var(--dim);
    --bx-line: var(--border);
    --bx-stroke: var(--border);
    --bx-primary: var(--ink);
    --bx-on-primary: white;
  }
  .stage .panel,
  .stage .bx-card {
    padding: 16px 18px;
    border-radius: 17px;
    background: var(--paper);
    border: 1px solid var(--border);
    box-shadow: 0 11px 28px #1a20551c;
    position: relative;
    width: 284px;
  }
  .stage .bx-table {
    width: 304px;
    box-shadow: 0 10px 30px #10164320;
    border-radius: 15px;
    overflow: hidden;
  }
  .stage .bx-table :is(td, th) {
    font-size: 13px;
    white-space: nowrap;
    padding: 7px 10px;
    height: 34px;
  }
  .stage .bx-table td:last-child {
    color: var(--inktext);
    font-weight: 650;
  }
  .stage .bx-table tr {
    transform-origin: center;
  }
  .stage .bx-note {
    padding: 13px;
    width: 271px;
    box-shadow: 0 12px 28px #18164020;
  }
  /* Let compact action rows grow to fit their labels within the 360px stage. */
  .stage .panel:has(> :is(.row, .split) > .bx-btn) {
    width: fit-content;
    min-width: 284px;
    max-width: 320px;
  }
  .stage .bx-btn {
    flex-shrink: 0;
    white-space: nowrap;
    font-weight: 600;
  }
  .stage .bx-input {
    border-radius: 9px;
  }
  .stage .bx-spinner {
    animation-duration: calc(var(--d) / 4);
  }
  .stage .bx-tag {
    font-size: 12px;
    line-height: 17px;
    padding: 3px 8px;
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
  }
  .stage .row,
  .stage .split {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .stage .split {
    justify-content: space-between;
  }
  .stage .column {
    display: grid;
    gap: 10px;
  }
  .stage .center {
    display: grid;
    place-items: center;
  }
  .stage .unit {
    background: var(--bx-low);
    border-radius: 9px;
    padding: 9px 11px;
    position: relative;
  }
  .stage .accent {
    color: var(--inktext);
  }
  .stage .tile {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    border-radius: 11px;
    background: var(--soft);
    color: var(--inktext);
    width: 36px;
    height: 36px;
  }
  .stage :is(h1, h2, h3, p, pre) {
    margin: 0;
  }
  .stage h3 {
    font-size: 16px;
    font-weight: 680;
  }
  .stage small {
    color: var(--dim);
    font-size: 12px;
  }
  .stage .mono {
    font:
      600 12px/1.55 ui-monospace,
      Menlo,
      monospace;
  }
  .stage .rail {
    height: 7px;
    background: var(--soft);
    border-radius: 9px;
    overflow: hidden;
  }
  .stage .rail i {
    height: 100%;
    display: block;
    background: linear-gradient(100deg, var(--ink), color-mix(in srgb, var(--ink) 61%, #67f5dd));
    border-radius: inherit;
    transform-origin: left;
  }
  .stage .impact {
    color: var(--inktext);
    font-size: 26px;
    font-weight: 740;
    font-variant-numeric: tabular-nums;
  }
  .stage .disc {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: white;
    background: linear-gradient(125deg, var(--ink), color-mix(in srgb, var(--ink) 65%, #87defc));
    box-shadow: 0 6px 14px color-mix(in srgb, var(--ink) 30%, transparent);
  }
  .stage[data-scrub] {
    touch-action: none;
    user-select: none;
    cursor: grab;
  }
  .stage[data-scrub]:active {
    cursor: grabbing;
  }
  .stage .bx-input input,
  .stage .bx-select {
    font-size: 14px;
  }
  .stage .bx-tabs [role='tablist'] {
    display: flex;
    gap: 4px;
  }
  .stage .bx-tabs [role='tab'] {
    flex: 1;
    padding: 6px;
  }
  .stage .bx-pages {
    gap: 4px;
  }
  .stage .bx-pages button {
    min-width: 27px;
    height: 29px;
  }
`

// Use the same logical component size in the gallery and the exported player.
export function prepareUI(node: HTMLElement) {
  const size = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    if (width && height) node.style.setProperty('--fit', String(Math.min(width / 360, height / 200)))
  })
  let active = true
  queueMicrotask(() => {
    if (active && node.parentElement) size.observe(node.parentElement)
  })
  onCleanup(() => {
    active = false
    size.disconnect()
  })
}

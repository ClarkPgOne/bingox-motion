import { Icon, Switch } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stopped i {
    animation-play-state: paused !important;
  }

  .rail i {
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
      scale: 1 1;
    }
  }
  svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    12%,
    58%,
    100% {
      translate: 0 0;
    }
    34% {
      translate: 0 -11px;
      scale: 1.13;
      filter: brightness(1.13);
    }
  }
`
export function Scene() {
  let active = true
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="download" size={19} />
            Asset pack
          </div>
          <Switch label="Download" bind:value={active} />
        </div>
        <div class={active ? '' : 'stopped'}>
          <div class="rail">
            <i style="width:72%" />
          </div>
        </div>
        <small>{active ? 'Downloading · 72%' : 'Paused'}</small>
      </div>
    </section>
  )
}

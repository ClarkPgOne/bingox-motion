import { Loading, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .tile:nth-child(2) {
    animation-delay: calc(var(--d) * 0.1) !important;
  }
  .tile:nth-child(3) {
    animation-delay: calc(var(--d) * 0.2) !important;
  }
  .tile:nth-child(4) {
    animation-delay: calc(var(--d) * 0.3) !important;
  }

  .tile {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      scale: 1 0.35;
    }
    18%,
    62% {
      scale: 1 1.1;
    }
    32%,
    79% {
      scale: 1 0.25;
    }
    49% {
      scale: 1 0.8;
    }
  }
  .bx-loading {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    27%,
    70% {
      filter: drop-shadow(0 0 9px var(--ink)) brightness(1.18);
      scale: 1.07;
    }
    52% {
      filter: none;
      scale: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Loading />
            Warming up
          </div>
          <small>4 modules</small>
        </div>
        <div class="row" style="justify-content:space-between">
          <span class="tile">
            <Icon name="code" size={19} />
          </span>
          <span class="tile">
            <Icon name="palette" size={19} />
          </span>
          <span class="tile">
            <Icon name="box" size={19} />
          </span>
          <span class="tile">
            <Icon name="layers" size={19} />
          </span>
        </div>
      </div>
    </section>
  )
}

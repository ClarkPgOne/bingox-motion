import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .target,
  .big {
    background: var(--bx-low);
    border-radius: 10px;
    display: grid;
    place-items: center;
    padding: 9px;
    gap: 6px;
    color: var(--fg);
  }
  .big {
    height: 106px;
    position: relative;
    background: linear-gradient(135deg, var(--soft), color-mix(in srgb, var(--ink) 47%, white));
    color: #142041;
    font-weight: bold;
  }
  .target {
    position: absolute;
    right: -14px;
    bottom: -6px;
    color: white;
    background: var(--ink) !important;
  }

  .target {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    29%,
    69% {
      scale: 1.21;
      filter: contrast(1.22);
    }
  }
  svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="big">
          <div class="disc">
            <Icon name="eye" size={20} />
          </div>
          Live
          <div class="target">
            <Icon name="expand" size={19} /> Mini
          </div>
        </div>
      </div>
    </section>
  )
}

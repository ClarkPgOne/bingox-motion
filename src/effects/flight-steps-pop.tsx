import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .surface {
    position: relative;
    width: 288px;
    padding: 15px 16px;
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: 18px;
    box-shadow: 0 13px 34px #15234324;
    display: grid;
    gap: 10px;
  }
  .surface b,
  .surface small,
  .cell {
    white-space: nowrap;
  }
  .cell {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 9px;
    background: var(--bx-low);
    border-radius: 9px;
  }
  .surface .rail i {
    animation: charge var(--d) var(--ease) infinite;
  }
  @keyframes charge {
    0%,
    100% {
      scale: 0.03 1;
    }
    55%,
    78% {
      scale: 1 1;
    }
  }

  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      scale: 0.63;
      opacity: 0;
    }
    23% {
      scale: 1.025;
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: none;
    }
  }
  .entry:nth-child(3) {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    46%,
    66% {
      filter: brightness(1.18);
      outline: 2px solid var(--inktext);
      outline-offset: 2px;
      border-radius: 7px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="compass" size={17} />
            Itinerary
          </b>
          <Tag dot tone="primary">
            2 stops
          </Tag>
        </div>
        <div class="split">
          <div class="cell entry" style="--n:0">
            SFO
          </div>
          <div class="cell entry" style="--n:1">
            SEA
          </div>
          <div class="cell entry" style="--n:2">
            YVR
          </div>
          <div class="cell entry" style="--n:3">
            YYC
          </div>
        </div>
        <div class="rail">
          <i style="width:74%" />
        </div>
      </div>
    </section>
  )
}

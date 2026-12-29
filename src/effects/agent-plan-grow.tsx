import { Icon, Loading } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel .row {
    color: var(--bx-success);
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
  .row:nth-child(2) {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <strong>Planning your trip</strong>
        <div class="row" style="">
          <Icon name="success" size={19} />
          Find places
        </div>
        <div class="row" style="">
          <Loading size={15} label="Check itinerary" />
        </div>
        <div class="rail">
          <i style="width:72%" />
        </div>
      </div>
    </section>
  )
}

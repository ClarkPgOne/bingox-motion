import { Grid, Icon } from '@bingox/ui'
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
  .target:nth-child(2),
  .target:nth-child(3) {
    animation-delay: calc(0.13 * var(--d)) !important;
  }

  .target {
    transform-origin: 0 100%;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      transform: rotate(-30deg) scale(0.26);
      opacity: 0;
    }
    32%,
    72% {
      transform: none;
      opacity: 1;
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Grid columns={2}>
          <div class="unit target">
            <Icon name="edit" size={19} />
            　To do
          </div>
          <div class="unit target">
            <Icon name="bolt" size={19} />
            　Active
          </div>
          <div class="unit target">
            <Icon name="user" size={19} />
            　Review
          </div>
          <div class="unit target">
            <Icon name="check" size={19} />
            　Done
          </div>
        </Grid>
      </div>
    </section>
  )
}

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
  .target {
    padding: 0 !important;
  }
  .target:nth-child(n + 5) {
    animation-delay: calc(0.15 * var(--d)) !important;
  }

  .target {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      transform: translateY(-40px) scale(0.94);
      opacity: 0;
    }
    29% {
      transform: translateY(5px);
    }
    36%,
    77% {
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
        <Grid columns={4}>
          <div class="target">
            <span class="tile">
              <Icon name="code" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="edit" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="book" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="table" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="grid" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="list" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="folder" size={19} />
            </span>
          </div>
          <div class="target">
            <span class="tile">
              <Icon name="star" size={19} />
            </span>
          </div>
        </Grid>
      </div>
    </section>
  )
}

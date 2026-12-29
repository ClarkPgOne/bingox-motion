import { Icon, Grid, Checkbox } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .unit:nth-child(2) {
    animation-delay: calc(0.17 * var(--d)) !important;
  }
  .rail {
    margin-top: 12px;
  }

  .unit {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    22%,
    72% {
      transform: translateY(-5px) scale(1.055);
      box-shadow: 0 10px 19px #18154328;
      z-index: 3;
    }
  }
  .rail i {
    transform-origin: left;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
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
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Which reply helps more?</b>
          <Icon name="message" size={19} />
        </div>
        <Grid columns={2}>
          <div class="unit">
            <Checkbox>Short</Checkbox>
            <div class="rail">
              <i style="width:68%" />
            </div>
          </div>
          <div class="unit">
            <Checkbox>Detailed</Checkbox>
            <div class="rail">
              <i style="width:92%" />
            </div>
          </div>
        </Grid>
      </div>
    </section>
  )
}

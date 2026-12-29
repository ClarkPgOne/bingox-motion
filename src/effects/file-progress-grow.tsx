import { Icon, Loading } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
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
  .tile {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    50% {
      transform: translateY(-14px);
      filter: drop-shadow(0 10px 6px #19164235);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <span class="tile">
              <Icon name="book" size={19} />
            </span>
            Draft.pdf
          </div>
          <Loading />
        </div>
        <div class="rail">
          <i style="width:96%" />
        </div>
        <small>Creating PDF</small>
      </div>
    </section>
  )
}

import { Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .impact {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    18% {
      scale: 0.73 1.2;
    }
    29% {
      scale: 1.17 0.86;
    }
    38% {
      scale: 0.91 1.09;
    }
    48% {
      scale: 1;
    }
    74% {
      scale: 1.1 0.91;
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
  let count = 6
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <b>Team seats</b>
        <div class="split">
          <Button label="Decrease" onClick={() => (count = Math.max(1, count - 1))}>
            −
          </Button>
          <span class="impact">{count}</span>
          <Button label="Increase" onClick={() => (count = Math.min(10, count + 1))}>
            +
          </Button>
        </div>
        <div class="rail">
          <i style={{ width: count * 10 + '%' }} />
        </div>
      </div>
    </section>
  )
}

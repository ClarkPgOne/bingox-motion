import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel .rail {
    height: 12px;
  }
  .rail:nth-child(3) i {
    animation-delay: calc(var(--d) * 0.07) !important;
  }
  .rail:nth-child(4) i {
    animation-delay: calc(var(--d) * 0.14) !important;
  }

  .rail i {
    background: linear-gradient(120deg, var(--soft), var(--ink), var(--soft));
    background-size: 320% 100%;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      background-position: 0 0;
    }
    62%,
    77% {
      background-position: 95% 0;
    }
  }
  .tile {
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
        <div class="row" style="">
          <span class="tile">
            <Icon name="book" size={19} />
          </span>
          <b>Loading articles</b>
        </div>
        <div class="rail">
          <i style="width:87%" />
        </div>
        <div class="rail">
          <i style="width:94%" />
        </div>
        <div class="rail">
          <i style="width:66%" />
        </div>
      </div>
    </section>
  )
}

import { Tag, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .sockets {
    position: relative;
    height: 76px;
  }
  .knob {
    position: absolute;
    left: 35px;
    border: 3px solid white;
    background: var(--ink);
    width: 15px;
    height: 15px;
    box-shadow: 0 0 14px var(--ink);
    border-radius: 50%;
  }
  .sockets i {
    position: absolute;
    left: 38px;
    width: 162px;
    height: 3px;
    background: var(--ink);
    transform-origin: left;
  }

  .knob {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    18%,
    29% {
      translate: 70.2px 0px;
      filter: drop-shadow(0 6px 4px #24377940);
    }
    44%,
    78% {
      translate: 156px 0px;
      scale: 0.94;
    }
  }
  .sockets i {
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
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Connect</b>
          <Tag dot tone="primary">
            Node 2
          </Tag>
        </div>
        <div class="split sockets">
          <span class="tile">
            <Icon name="folder" size={19} />
          </span>
          <i />
          <span class="knob" />
          <span class="tile">
            <Icon name="bolt" size={19} />
          </span>
        </div>
      </div>
    </section>
  )
}

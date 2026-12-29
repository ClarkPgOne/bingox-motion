import { Tag, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .pad {
    height: 92px;
    display: flex;
    align-items: center;
    position: relative;
    background: radial-gradient(circle, var(--border) 1px, transparent 1.3px) 0 0/12px 12px;
  }
  .guide {
    position: absolute;
    inset: 0 auto 0 126px;
    border-left: 1px dashed var(--ink);
  }
  .pad .tile {
    border: 1px solid var(--ink);
  }

  .tile {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    10% {
      translate: -7.02px 0px;
      scale: 0.96;
    }
    38%,
    65% {
      translate: 108px 0px;
      filter: drop-shadow(0 4px 8px var(--ink));
    }
    78% {
      translate: 97.2px 0px;
    }
  }
  .guide {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    12%,
    100% {
      clip-path: inset(0 -5px 100% -5px round 7px);
    }
    44%,
    76% {
      clip-path: inset(-5px round 7px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Artboard</b>
          <Tag dot tone="primary">
            X = 120
          </Tag>
        </div>
        <div class="pad">
          <div class="guide" />
          <span class="tile">
            <Icon name="box" size={25} />
          </span>
        </div>
      </div>
    </section>
  )
}

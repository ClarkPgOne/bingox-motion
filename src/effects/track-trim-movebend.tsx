import { Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .track {
    display: flex;
    align-items: center;
    gap: 3px;
    height: 78px;
    position: relative;
    overflow: hidden;
  }
  .track i {
    width: 3px;
    background: var(--ink);
    border-radius: 5px;
  }
  .track b {
    position: absolute;
    background: white;
    color: #13213d;
    font-size: 11px;
    display: grid;
    place-items: center;
    inset: 0 auto 0 94px;
    width: 14px;
    border-radius: 4px;
    box-shadow: 120px 0 0 120px #050711aa;
  }

  .track b {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    20% {
      translate: 54px -26px;
      rotate: -12deg;
    }
    43%,
    72% {
      translate: 108px 0px;
    }
  }
  .track i {
    transform-origin: bottom;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    16%,
    61% {
      scale: 1 0.34;
    }
    39%,
    83% {
      scale: 1 1.12;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Trim audio</b>
          <Tag dot tone="primary">
            00:12
          </Tag>
        </div>
        <div class="track">
          <i style="height:10.0px" />
          <i style="height:58.5px" />
          <i style="height:45.1px" />
          <i style="height:33.0px" />
          <i style="height:61.8px" />
          <i style="height:24.5px" />
          <i style="height:51.3px" />
          <i style="height:54.4px" />
          <i style="height:19.1px" />
          <i style="height:61.0px" />
          <i style="height:37.9px" />
          <i style="height:40.8px" />
          <i style="height:60.2px" />
          <i style="height:15.6px" />
          <i style="height:56.2px" />
          <i style="height:49.1px" />
          <i style="height:27.9px" />
          <i style="height:62.0px" />
          <i style="height:29.8px" />
          <i style="height:47.6px" />
          <i style="height:57.1px" />
          <i style="height:13.5px" />
          <i style="height:59.6px" />
          <i style="height:42.5px" />
          <i style="height:36.1px" />
          <i style="height:61.4px" />
          <i style="height:21.1px" />
          <i style="height:53.3px" />
          <i style="height:52.5px" />
          <i style="height:22.5px" />
          <i style="height:61.6px" />
          <i style="height:34.9px" />
          <i style="height:43.5px" />
          <i style="height:59.2px" />
          <i style="height:12.1px" />
          <i style="height:57.7px" />
          <i style="height:46.7px" />
          <i style="height:31.1px" />
          <i style="height:61.9px" />
          <b>Ⅱ</b>
        </div>
      </div>
    </section>
  )
}

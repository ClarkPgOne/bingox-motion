import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .pieces {
    display: flex;
    gap: 3px;
  }
  .pieces i {
    flex: 1;
    height: 25px;
    border-radius: 4px;
    background: var(--ink);
  }
  .pieces i:nth-child(n + 11) {
    background: var(--soft);
  }

  .pieces i {
    transform-origin: bottom;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      scale: 1 0.08;
    }
    53%,
    75% {
      scale: 1 1;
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
        <div class="split">
          <div class="row" style="">
            <span class="tile">
              <Icon name="folder" size={19} />
            </span>
            <b>Motion.zip</b>
          </div>
          <Tag dot tone="primary">
            66%
          </Tag>
        </div>
        <div class="pieces">
          <i style="animation-delay:calc(var(--d)*0)!important" />
          <i style="animation-delay:calc(var(--d)*0.021)!important" />
          <i style="animation-delay:calc(var(--d)*0.042)!important" />
          <i style="animation-delay:calc(var(--d)*0.063)!important" />
          <i style="animation-delay:calc(var(--d)*0.084)!important" />
          <i style="animation-delay:calc(var(--d)*0.105)!important" />
          <i style="animation-delay:calc(var(--d)*0.126)!important" />
          <i style="animation-delay:calc(var(--d)*0.147)!important" />
          <i style="animation-delay:calc(var(--d)*0.168)!important" />
          <i style="animation-delay:calc(var(--d)*0.189)!important" />
          <i style="animation-delay:calc(var(--d)*0.21)!important" />
          <i style="animation-delay:calc(var(--d)*0.231)!important" />
          <i style="animation-delay:calc(var(--d)*0.252)!important" />
          <i style="animation-delay:calc(var(--d)*0.273)!important" />
          <i style="animation-delay:calc(var(--d)*0.294)!important" />
        </div>
        <small>10 of 15 sent</small>
      </div>
    </section>
  )
}

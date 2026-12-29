import { Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .budget {
    display: flex;
    gap: 3px;
  }
  .budget i {
    flex: 1;
    height: 23px;
    border-radius: 3px;
    background: var(--ink);
  }
  .budget i:nth-child(n + 26) {
    background: var(--soft);
  }

  .budget i {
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
  .impact {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Context</b>
          <Tag dot tone="warning">
            13% remaining
          </Tag>
        </div>
        <div class="impact">28K / 32K</div>
        <div class="budget">
          <i style="animation-delay:calc(var(--d)*0)!important" />
          <i style="animation-delay:calc(var(--d)*0.009)!important" />
          <i style="animation-delay:calc(var(--d)*0.018)!important" />
          <i style="animation-delay:calc(var(--d)*0.02699)!important" />
          <i style="animation-delay:calc(var(--d)*0.036)!important" />
          <i style="animation-delay:calc(var(--d)*0.045)!important" />
          <i style="animation-delay:calc(var(--d)*0.05399)!important" />
          <i style="animation-delay:calc(var(--d)*0.063)!important" />
          <i style="animation-delay:calc(var(--d)*0.072)!important" />
          <i style="animation-delay:calc(var(--d)*0.08099)!important" />
          <i style="animation-delay:calc(var(--d)*0.09)!important" />
          <i style="animation-delay:calc(var(--d)*0.09899)!important" />
          <i style="animation-delay:calc(var(--d)*0.10799)!important" />
          <i style="animation-delay:calc(var(--d)*0.11699)!important" />
          <i style="animation-delay:calc(var(--d)*0.126)!important" />
          <i style="animation-delay:calc(var(--d)*0.13499)!important" />
          <i style="animation-delay:calc(var(--d)*0.144)!important" />
          <i style="animation-delay:calc(var(--d)*0.153)!important" />
          <i style="animation-delay:calc(var(--d)*0.16199)!important" />
          <i style="animation-delay:calc(var(--d)*0.17099)!important" />
          <i style="animation-delay:calc(var(--d)*0.18)!important" />
          <i style="animation-delay:calc(var(--d)*0.18899)!important" />
          <i style="animation-delay:calc(var(--d)*0.19799)!important" />
          <i style="animation-delay:calc(var(--d)*0.207)!important" />
          <i style="animation-delay:calc(var(--d)*0.21599)!important" />
          <i style="animation-delay:calc(var(--d)*0.22499)!important" />
          <i style="animation-delay:calc(var(--d)*0.23399)!important" />
          <i style="animation-delay:calc(var(--d)*0.243)!important" />
          <i style="animation-delay:calc(var(--d)*0.252)!important" />
          <i style="animation-delay:calc(var(--d)*0.26099)!important" />
        </div>
      </div>
    </section>
  )
}

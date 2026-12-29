import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .orb {
    position: relative;
    display: grid;
    place-items: center;
    width: 126px;
    height: 126px;
    margin-bottom: 25px;
    animation: rotate var(--d) linear infinite;
  }
  .orb i {
    position: absolute;
    inset: 8px;
    border-radius: 51% 39% 63% 46%;
    border: 2px solid var(--ink);
    box-shadow:
      inset 0 0 15px var(--ink),
      0 0 13px #744bf483;
    mix-blend-mode: screen;
  }
  .orb i:nth-child(3n) {
    border-color: #61eaf3;
  }
  .caption {
    position: absolute;
    bottom: 16px;
    letter-spacing: 2px;
    color: #e6ebff;
  }
  @keyframes rotate {
    to {
      transform: rotate(360deg);
    }
  }

  .orb i {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      scale: 0.4;
      rotate: -75deg;
      filter: blur(3px);
    }
    43%,
    76% {
      scale: 1;
      rotate: 45deg;
      filter: blur(0);
    }
  }
  .orb svg {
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="orb">
        <i style="rotate:0deg;animation-delay:calc(var(--d)*0)!important" />
        <i style="rotate:20deg;animation-delay:calc(var(--d)*0.034)!important" />
        <i style="rotate:40deg;animation-delay:calc(var(--d)*0.068)!important" />
        <i style="rotate:60deg;animation-delay:calc(var(--d)*0.102)!important" />
        <i style="rotate:80deg;animation-delay:calc(var(--d)*0.136)!important" />
        <i style="rotate:100deg;animation-delay:calc(var(--d)*0.17)!important" />
        <i style="rotate:120deg;animation-delay:calc(var(--d)*0.204)!important" />
        <i style="rotate:140deg;animation-delay:calc(var(--d)*0.238)!important" />
        <i style="rotate:160deg;animation-delay:calc(var(--d)*0.272)!important" />
        <Icon name="bolt" size={36} />
      </div>
      <div class="caption">Thinking…</div>
    </section>
  )
}

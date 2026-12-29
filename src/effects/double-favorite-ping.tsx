import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .phone {
    background: var(--paper);
    border: 5px solid var(--border);
    border-radius: 22px;
    width: 222px;
    height: 174px;
    padding: 12px 13px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 25px #1112;
  }
  .phone > .split {
    margin-bottom: 12px;
  }
  .surface {
    position: absolute;
    bottom: 0;
    padding: 12px 15px;
    left: 0;
    right: 0;
    background: var(--soft);
    border-radius: 17px 17px 0 0;
  }
  .handle {
    width: 43px;
    height: 4px;
    border-radius: 15px;
    background: var(--dim);
    margin: auto auto 11px;
  }
  .phone .unit {
    font-size: 13px;
  }
  .finger {
    position: absolute;
    z-index: 3;
    width: 21px;
    height: 21px;
    display: block;
    border-radius: 50%;
    background: var(--ink);
    border: 4px solid #fff9;
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--ink) 28%, transparent);
  }
  .poster {
    background: linear-gradient(38deg, #4336b5, var(--ink), #ffca85);
    color: white;
    display: grid;
    place-items: center;
    gap: 6px;
    padding: 9px;
    border-radius: 13px;
  }
  .poster svg {
    fill: #fff;
  }
  .finger {
    left: 125px;
    bottom: 35px;
  }

  .poster svg {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    17%,
    62% {
      translate: 0 -13px;
      scale: 1.21;
    }
    36%,
    79% {
      translate: 0 0;
      scale: 0.9;
    }
  }
  .finger {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    30%,
    100% {
      translate: 0 -11px;
      scale: 1.15;
    }
    45%,
    71% {
      scale: 0.74;
      translate: 0 4px;
    }
  }
  .poster b {
    animation: track3 var(--d) var(--ease) infinite both;
  }
  @keyframes track3 {
    0%,
    9%,
    100% {
      transform: translateY(26px);
      opacity: 0;
    }
    29% {
      transform: translateY(-4px);
    }
    37%,
    79% {
      transform: none;
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Explore</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="poster">
          <Icon name="heart" size={55} />
          <b>Light &amp; Color</b>
        </div>
        <i class="finger" />
      </div>
    </section>
  )
}

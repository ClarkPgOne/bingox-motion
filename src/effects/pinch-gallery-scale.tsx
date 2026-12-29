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
  .scene {
    background: linear-gradient(155deg, #89ecff, #6195ef 53%, #3331a8 54%, #161768);
    height: 102px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    overflow: hidden;
  }
  .finger {
    top: 84px;
    left: 89px;
  }
  .finger:last-child {
    left: 109px;
  }
  @keyframes spread {
    35%,
    75% {
      translate: -45px 30px;
    }
  }
  @keyframes away {
    35%,
    75% {
      translate: 45px -30px;
    }
  }
  .phone .finger {
    animation: spread var(--d) var(--ease) infinite both;
  }
  .phone .finger:last-child {
    animation-name: away;
  }

  .scene {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    29%,
    69% {
      scale: 1.21;
      filter: contrast(1.22);
    }
  }
  .scene svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    29%,
    49% {
      background: var(--ink);
      color: white;
      box-shadow: 0 3px 18px color-mix(in srgb, var(--ink) 42%, transparent);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Photos</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="scene">
          <Icon name="sun" size={32} />
        </div>
        <i class="finger" />
        <i class="finger" />
      </div>
    </section>
  )
}

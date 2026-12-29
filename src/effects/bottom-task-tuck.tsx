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
  .app {
    background: var(--soft);
    height: 92px;
    display: grid;
    place-items: center;
    border-radius: 15px;
  }
  .app b {
    font-size: 27px;
  }
  .handle {
    margin-top: 8px;
  }

  .app {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    30%,
    70% {
      scale: 0.68;
      opacity: 0.45;
      filter: grayscale(1);
    }
  }
  .handle {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    12%,
    58%,
    100% {
      translate: 0 0;
    }
    34% {
      translate: 0 -11px;
      scale: 1.13;
      filter: brightness(1.13);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Tasks</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="app">
          <div class="row" style="">
            <span class="tile">
              <Icon name="sun" size={19} />
            </span>
            Sunny
          </div>
          <b>24°</b>
        </div>
        <div class="handle" />
      </div>
    </section>
  )
}

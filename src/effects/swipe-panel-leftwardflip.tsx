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
  .deck {
    display: flex;
    gap: 8px;
  }
  .deck div {
    flex: none;
    background: linear-gradient(130deg, var(--ink), #9774ff);
    border-radius: 11px;
    padding: 10px;
    color: white;
    width: 76px;
  }
  .deck div:nth-child(2) {
    filter: hue-rotate(-76deg);
  }
  .deck div:nth-child(3) {
    filter: hue-rotate(94deg);
  }

  .deck {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    21% {
      rotate: y 102deg;
      scale: 0.75;
    }
    40%,
    72% {
      translate: -84px 0px;
      rotate: y 360deg;
    }
  }
  .deck div:nth-child(2) {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    22%,
    72% {
      transform: translateY(-5px) scale(1.055);
      box-shadow: 0 10px 19px #18154328;
      z-index: 3;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Trips</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="deck">
          <div>
            <Icon name="compass" size={19} />
            <h3>Kyoto</h3>01
          </div>
          <div>
            <Icon name="compass" size={19} />
            <h3>Dali</h3>02
          </div>
          <div>
            <Icon name="compass" size={19} />
            <h3>Lisbon</h3>03
          </div>
        </div>
      </div>
    </section>
  )
}

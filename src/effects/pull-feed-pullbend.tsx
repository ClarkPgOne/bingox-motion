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
  .spin {
    position: absolute;
    top: 45px;
    left: 96px;
    color: var(--inktext);
  }
  .unit .row {
    margin-bottom: 5px;
  }

  .unit {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    20% {
      translate: 29px 22.5px;
      rotate: -12deg;
    }
    43%,
    72% {
      translate: 0px 45px;
    }
  }
  .spin {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    18% {
      rotate: 0;
    }
    68%,
    100% {
      rotate: 360deg;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Today</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="spin">
          <Icon name="reset" size={19} />
        </div>
        <div class="unit">
          <div class="row" style="">
            <span class="tile">
              <Icon name="book" size={19} />
            </span>
            Digest
          </div>
          <div class="rail">
            <i style="width:72%" />
          </div>
        </div>
      </div>
    </section>
  )
}

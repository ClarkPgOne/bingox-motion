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
  .notice {
    background: var(--soft);
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 7px;
    position: relative;
    z-index: 1;
    animation: hide var(--d) var(--ease) infinite both;
  }
  @keyframes hide {
    35%,
    74% {
      opacity: 0;
    }
  }

  .phone .unit {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    20% {
      translate: 29px -25px;
      rotate: -12deg;
    }
    43%,
    72% {
      translate: 0px -50px;
    }
  }
  .notice .row {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    10% {
      translate: 0px 6px;
      scale: 0.96;
    }
    38%,
    65% {
      translate: 0px -50px;
      filter: drop-shadow(0 4px 8px var(--ink));
    }
    78% {
      translate: 0px -42px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Inbox</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="notice">
          <div class="row" style="">
            <Icon name="bell" size={19} />
            Meeting invite
          </div>
        </div>
        <div class="unit">
          <div class="row" style="">
            <Icon name="mail" size={19} />
            New mail
          </div>
        </div>
      </div>
    </section>
  )
}

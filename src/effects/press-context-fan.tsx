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
  .actions {
    position: absolute;
    top: 75px;
    left: 64px;
    background: var(--soft);
    padding: 10px;
    border-radius: 12px;
    font-size: 12px;
    display: grid;
    gap: 7px;
  }
  .finger {
    left: 37px;
    top: 67px;
  }

  .actions {
    transform-origin: 0 100%;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      transform: rotate(-30deg) scale(0.26);
      opacity: 0;
    }
    32%,
    72% {
      transform: none;
      opacity: 1;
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
  .disc {
    animation: track3 var(--d) var(--ease) infinite both;
  }
  @keyframes track3 {
    20%,
    65% {
      transform: translateY(4px) scale(0.88);
    }
    31%,
    75% {
      transform: scale(1.07);
    }
    43%,
    92% {
      transform: none;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Apps</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="row" style="">
          <div class="disc">
            <Icon name="layers" size={20} />
          </div>
          <small>Workspace</small>
        </div>
        <div class="actions">
          <div class="row" style="">
            <Icon name="edit" size={15} />
            Rename
          </div>
          <div class="row" style="">
            <Icon name="copy" size={15} />
            Copy link
          </div>
        </div>
        <i class="finger" />
      </div>
    </section>
  )
}

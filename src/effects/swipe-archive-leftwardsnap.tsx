import { Icon, Avatar } from '@bingox/ui'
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
    color: white;
    background: linear-gradient(90deg, var(--ink) 50%, #ea5976 50%);
    display: flex;
    justify-content: space-around;
    align-items: center;
    position: absolute;
    right: 13px;
    top: 43px;
    width: 84px;
    height: 46px;
    border-radius: 9px;
  }
  .unit {
    margin-bottom: 10px;
  }

  .unit {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    31% {
      translate: -94.08px 0px;
      scale: 1.12;
    }
    40%,
    72% {
      translate: -84px 0px;
    }
  }
  .actions {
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
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Recent</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="actions">
          <Icon name="folder" size={19} />
          <Icon name="close" size={19} />
        </div>
        <div class="unit">
          <div class="row" style="">
            <Avatar name="J" tone="primary" size={28} />
            Update
          </div>
        </div>
        <small>1 unread message</small>
      </div>
    </section>
  )
}

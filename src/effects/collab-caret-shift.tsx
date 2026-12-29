import { Icon, Avatar } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .unit {
    height: 89px;
    padding-top: 15px !important;
  }
  .unit span {
    background: var(--soft);
    padding: 3px;
  }
  .caret {
    display: inline-block;
    margin: 8px 0 0 120px;
    color: white;
    background: var(--ink);
    padding: 3px 10px 3px 4px;
    border-radius: 0 14px 14px 14px;
    position: relative;
  }
  .caret:before {
    content: '';
    position: absolute;
    top: -24px;
    left: 0;
    background: var(--ink);
    width: 2px;
    height: 25px;
  }

  .caret {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    29%,
    73% {
      translate: 28px 0;
    }
  }
  .unit p span {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="edit" size={17} />
            <b>Live editing</b>
          </div>
          <small>BingoX Studio</small>
        </div>
        <div class="unit mono">
          <p>
            Capture light in <span>every frame</span>
          </p>
          <div class="caret">
            <div class="row" style="">
              <Avatar name="L" tone="primary" size={22} />
              Lin
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

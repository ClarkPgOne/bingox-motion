import { Icon, Switch } from '@bingox/ui'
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
  .surface {
    bottom: -51px;
  }

  .surface {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    21% {
      rotate: x 102deg;
      scale: 0.75;
    }
    40%,
    72% {
      translate: 0px -50px;
      rotate: x 360deg;
    }
  }
  .handle {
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
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Preferences</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="row" style="">
          <span class="tile">
            <Icon name="bell" size={19} />
          </span>
          Alerts
        </div>
        <div class="surface">
          <div class="handle" />
          <div class="split">
            Reminders
            <Switch defaultValue={true} />
          </div>
          <small>Weekdays at 9 AM</small>
        </div>
      </div>
    </section>
  )
}

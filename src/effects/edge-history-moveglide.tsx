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
  .article {
    position: absolute;
    inset: 0;
    padding: 20px;
    background: var(--paper);
    box-shadow: -4px 0 19px #2023412e;
  }

  .article {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    10% {
      translate: -7.02px 0px;
      scale: 0.96;
    }
    38%,
    65% {
      translate: 108px 0px;
      filter: drop-shadow(0 4px 8px var(--ink));
    }
    78% {
      translate: 97.2px 0px;
    }
  }
  .tile {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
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
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="phone">
        <div class="split">
          <b>Files</b>
          <Icon name="menu" size={16} />
        </div>
        <div class="row" style="">
          <span class="tile">
            <Icon name="folder" size={19} />
          </span>
          Docs
        </div>
        <div class="article">
          <div class="row" style="">
            <Icon name="left" size={19} />
            Details
          </div>
          <br />
          <div class="rail">
            <i style="width:80%" />
          </div>
          <br />
          <div class="rail">
            <i style="width:60%" />
          </div>
        </div>
      </div>
    </section>
  )
}

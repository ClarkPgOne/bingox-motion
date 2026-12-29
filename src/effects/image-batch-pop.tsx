import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .surface {
    position: relative;
    width: 288px;
    padding: 15px 16px;
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: 18px;
    box-shadow: 0 13px 34px #15234324;
    display: grid;
    gap: 10px;
  }
  .surface b,
  .surface small {
    white-space: nowrap;
  }
  .surface .rail i {
    animation: charge var(--d) var(--ease) infinite;
  }
  @keyframes charge {
    0%,
    100% {
      scale: 0.03 1;
    }
    55%,
    78% {
      scale: 1 1;
    }
  }
  .pile {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 68px;
  }
  .pile span {
    width: 46px;
    height: 54px;
    display: grid;
    place-items: center;
    background: linear-gradient(
      156deg,
      color-mix(in srgb, var(--ink) calc(43% + 15% * var(--n)), #9fd8ff),
      var(--ink)
    );
    border-radius: 9px;
    color: white;
    box-shadow: 0 3px 10px #12225230;
    rotate: calc((var(--n) - 1.5) * 3deg);
    margin-left: 0px;
  }
  .pile i {
    width: 39px;
    height: 40px;
    background:
      radial-gradient(circle at 65% 22%, #ffffcc 11%, transparent 12%),
      linear-gradient(150deg, transparent 55%, #23508c 56%),
      linear-gradient(220deg, transparent 55%, #13988b 56%), linear-gradient(#35a2fc, #faeadb);
    border-radius: 5px;
  }
  .pile b {
    font-size: 22px;
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      scale: 0.63;
      opacity: 0;
    }
    23% {
      scale: 1.025;
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: none;
    }
  }
  .surface .split b {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    42%,
    66% {
      transform: translateY(-3px);
      filter: drop-shadow(0 3px 6px var(--soft));
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="grid" size={17} />
            Photos
          </b>
          <Tag dot tone="primary">
            6 images
          </Tag>
        </div>
        <div class="pile">
          <span class="entry" style="--n:0">
            <i />
          </span>
          <span class="entry" style="--n:1">
            <i />
          </span>
          <span class="entry" style="--n:2">
            <i />
          </span>
          <span class="entry" style="--n:3">
            <i />
          </span>
        </div>
        <div class="rail">
          <i style="width:76%" />
        </div>
      </div>
    </section>
  )
}

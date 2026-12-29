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
    gap: 0px;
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
    rotate: calc((var(--n) - 1.5) * 9deg);
    margin-left: -18px;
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
      transform: translate(25px, -9px) rotate(8deg) scale(0.84);
      opacity: 0;
    }
    23% {
      transform: translate(-2px, 1px) rotate(-1deg) scale(1.01);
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
    40%,
    66% {
      scale: 1.035;
      filter: brightness(1.1) saturate(1.6);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="box" size={17} />
            Archive.zip
          </b>
          <Tag dot tone="primary">
            12 MB
          </Tag>
        </div>
        <div class="pile">
          <span class="entry" style="--n:0">
            <Icon name="box" size={22} />
          </span>
          <span class="entry" style="--n:1">
            <Icon name="folder" size={22} />
          </span>
          <span class="entry" style="--n:2">
            <Icon name="copy" size={22} />
          </span>
          <span class="entry" style="--n:3">
            <Icon name="box" size={22} />
          </span>
        </div>
        <div class="rail">
          <i style="width:98%" />
        </div>
      </div>
    </section>
  )
}

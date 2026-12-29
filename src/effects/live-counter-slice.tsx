import { Icon, Input } from '@bingox/ui'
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

  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      clip-path: inset(45% 50% round 20px);
      translate: 0 12px;
    }
    23% {
      clip-path: inset(0 round 4px);
      translate: 0 -1px;
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: inset(0 round 4px);
    }
  }
  .focus {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    0%,
    18%,
    100% {
      clip-path: inset(0 95% 0 0);
      opacity: 0.35;
    }
    40%,
    66% {
      clip-path: inset(0 -3px 0 -3px);
      opacity: 1;
    }
  }
`
export function Scene() {
  let bio = 'Design in motion'
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="edit" size={17} />
            Bio
          </b>
          <small>{bio.length} / 40</small>
        </div>
        <div class="entry">
          <Input label="Bio" bind:value={bio} />
        </div>
        <div class="rail focus">
          <i style={{ width: Math.min(100, bio.length * 2.5) + '%' }} />
        </div>
      </div>
    </section>
  )
}

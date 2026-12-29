import { Icon, Typography } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .state {
    gap: 4px;
    min-width: 206px;
  }
  .state .bx-type {
    font-size: 14px;
  }
  .state .bx-type:first-of-type {
    font-size: 19px;
    font-weight: 680;
  }
  .state .art {
    width: 96px;
    height: 82px;
    display: grid;
    place-items: center;
    position: relative;
    color: var(--inktext);
  }
  .state .art i,
  .state .art b {
    position: absolute;
    width: 8px;
    height: 8px;
    top: 6px;
    right: -4px;
    border-radius: 3px;
    background: var(--ink);
    transform: rotate(42deg);
  }
  .state .art b {
    top: 65px;
    left: -11px;
  }
  .state .art .disc {
    width: 62px;
    height: 62px;
  }
  .rail {
    width: 177px;
  }

  .state .art > :first-child {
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
  .state .art i,
  .state .art b {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      transform: translate(-12px, 0);
    }
    25% {
      transform: translate(0, -12px);
    }
    50% {
      transform: translate(12px, 0);
    }
    75% {
      transform: translate(0, 12px);
    }
  }
  .bx-type:last-of-type {
    animation: track3 var(--d) var(--ease) infinite both;
  }
  @keyframes track3 {
    0%,
    12%,
    100% {
      clip-path: inset(-4px 100% -4px 0 round 8px);
    }
    48%,
    78% {
      clip-path: inset(-4px round 8px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="state column center">
        <div class="art">
          <div class="disc">
            <Icon name="folder" size={36} />
          </div>
          <i />
          <b />
        </div>
        <Typography variant="heading">No projects yet</Typography>
        <Typography variant="muted">Create your first project</Typography>
      </div>
    </section>
  )
}

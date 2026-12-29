import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .old {
    background: #ed486622;
    color: #ffafc1;
    text-decoration: line-through;
  }
  .added {
    background: #22c89338;
    color: #82fed9;
  }
  .unit p {
    padding: 3px 8px;
  }

  .added {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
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
  .old {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    30%,
    70% {
      scale: 0.68;
      opacity: 0.45;
      filter: grayscale(1);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="code" size={17} />
            <b>theme.css</b>
          </div>
          <small>BingoX Studio</small>
        </div>
        <div class="unit mono">
          <p>12 ｜ .brand </p>
          <p class="old">−　opacity: .25</p>
          <p class="added">+　opacity: .95</p>
        </div>
      </div>
    </section>
  )
}

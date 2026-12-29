import { Icon, Switch } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .book {
    padding: 11px;
    border-radius: 8px;
    background: #fff0c4;
    font-size: 19px;
    font-weight: 700;
  }
  .dim {
    color: #e6dcff;
    background: #232044;
  }

  .book {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      clip-path: circle(0 at 50% 50%);
    }
    48%,
    78% {
      clip-path: circle(92% at 50% 50%);
    }
  }
  .row svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    18% {
      rotate: 0;
    }
    68%,
    100% {
      rotate: 360deg;
    }
  }
`
export function Scene() {
  let dark = true
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            {dark ? <Icon name="moon" /> : <Icon name="sun" />}
            <strong>Night mode</strong>
          </div>
          <Switch label="Night mode" bind:value={dark} />
        </div>
        <div class={dark ? 'book dim' : 'book'}>Aa   Sea & Sky</div>
      </div>
    </section>
  )
}

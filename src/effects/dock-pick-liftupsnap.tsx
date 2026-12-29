import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .apps {
    margin-top: 45px;
    background: #ffffffb0;
    padding: 16px;
    border-radius: 27px;
    box-shadow: 0 12px 24px #2e0c5e20;
    display: flex;
    gap: 11px;
  }
  .apps .disc:nth-child(2n) {
    filter: hue-rotate(67deg);
  }
  .apps .disc:nth-child(3) {
    filter: hue-rotate(-45deg);
  }

  .apps .disc:nth-child(3) {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    31% {
      translate: 0px -56px;
      scale: 1.12;
    }
    40%,
    72% {
      translate: 0px -50px;
    }
  }
  .apps .disc:nth-child(even) {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    18%,
    58% {
      transform: rotate(-8deg);
    }
    36%,
    74% {
      transform: rotate(8deg);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="apps">
        <div class="disc">
          <Icon name="home" size={20} />
        </div>
        <div class="disc">
          <Icon name="mail" size={20} />
        </div>
        <div class="disc">
          <Icon name="compass" size={20} />
        </div>
        <div class="disc">
          <Icon name="palette" size={20} />
        </div>
        <div class="disc">
          <Icon name="grid" size={20} />
        </div>
      </div>
    </section>
  )
}

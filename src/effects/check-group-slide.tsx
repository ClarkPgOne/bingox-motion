import { Checkbox } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel {
    gap: 8px;
  }
  .bx-choice {
    padding-inline: 6px;
  }
  .bx-choice:nth-of-type(2) {
    animation-delay: calc(0.07 * var(--d)) !important;
  }
  .bx-choice:last-child {
    animation-delay: calc(0.14 * var(--d)) !important;
  }

  .bx-choice {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      opacity: 0;
      transform: translateX(70px);
    }
    32%,
    79% {
      opacity: 1;
      transform: none;
    }
  }
  .bx-check {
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
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <strong>Notifications</strong>
        <Checkbox defaultValue={true}>Project activity</Checkbox>
        <Checkbox defaultValue={true}>Weekly digest</Checkbox>
        <Checkbox>Product news</Checkbox>
      </div>
    </section>
  )
}

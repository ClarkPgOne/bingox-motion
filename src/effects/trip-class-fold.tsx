import { Tabs } from '@bingox/ui'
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
  .cell {
    padding: 14px;
  }
  .cell strong {
    font-size: 19px;
    color: var(--inktext);
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: perspective(450px) rotateX(-76deg);
      opacity: 0;
      transform-origin: top;
    }
    23% {
      transform: perspective(450px) rotateX(5deg);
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
  .focus {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    46%,
    66% {
      filter: brightness(1.18);
      outline: 2px solid var(--inktext);
      outline-offset: 2px;
      border-radius: 7px;
    }
  }
`
export function Scene() {
  let seat = 'Plus'
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <Tabs items={['Basic', 'Plus', 'Flex']} bind:value={seat} label="Fare" />
        <div class="entry cell split">
          <b>PAR ✈ LHR</b>
          <strong class="focus">{seat === 'Plus' ? '€ 95' : seat === 'Flex' ? '€ 140' : '€ 68'}</strong>
        </div>
      </div>
    </section>
  )
}

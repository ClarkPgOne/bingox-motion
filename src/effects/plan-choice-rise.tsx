import { Radio, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-radio {
    padding: 10px;
    background: var(--soft);
    border-radius: 11px;
  }
  .bx-radio label {
    flex: 1;
  }

  .impact {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: translateY(26px);
      opacity: 0;
    }
    29% {
      transform: translateY(-4px);
    }
    37%,
    79% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    27%,
    70% {
      filter: drop-shadow(0 0 9px var(--ink)) brightness(1.18);
      scale: 1.07;
    }
    52% {
      filter: none;
      scale: 1;
    }
  }
`
export function Scene() {
  let plan = 'y'
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <Radio
          name="billing"
          options={[
            { label: 'Monthly', value: 'm' },
            { label: 'Yearly', value: 'y' },
          ]}
          bind:value={plan}
        />
        <div class="split">
          <strong class="impact">{plan === 'y' ? '¥ 288' : '¥ 32'}</strong>
          <Tag>{plan === 'y' ? 'Save 25%' : 'Renews monthly'}</Tag>
        </div>
      </div>
    </section>
  )
}

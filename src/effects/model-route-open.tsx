import { Radio, Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .row {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    12%,
    100% {
      clip-path: inset(0 -5px 100% -5px round 7px);
    }
    44%,
    76% {
      clip-path: inset(-5px round 7px);
    }
  }
  .disc {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      scale: 0.4;
      rotate: -75deg;
      filter: blur(3px);
    }
    43%,
    76% {
      scale: 1;
      rotate: 45deg;
      filter: blur(0);
    }
  }
`
export function Scene() {
  let model = 'deep'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Radio
          name="model"
          options={[
            { label: 'Fast', value: 'fast' },
            { label: 'Deep', value: 'deep' },
          ]}
          bind:value={model}
        />
        <div class="row" style="">
          <div class="disc">
            <Icon name="layers" size={20} />
          </div>
          <b>{model === 'fast' ? 'Quick reply' : 'Deep dive'}</b>
          <Tag>{model === 'fast' ? 'F' : 'D'}</Tag>
        </div>
      </div>
    </section>
  )
}

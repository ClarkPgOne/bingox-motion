import { Tag, Select } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel {
    margin-top: -37px;
  }
  .bx-select-panel {
    max-height: 82px;
    overflow: auto;
  }

  .bx-select {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    24%,
    71% {
      border-color: var(--ink);
      box-shadow:
        0 0 0 4px color-mix(in srgb, var(--ink) 19%, transparent),
        0 6px 17px color-mix(in srgb, var(--ink) 20%, transparent);
    }
  }
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      transform: translateX(-45px) rotate(-180deg) scale(0.45);
      opacity: 0;
    }
    35%,
    75% {
      transform: none;
      opacity: 1;
    }
  }
`
export function Scene() {
  let place = 'Hangzhou'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Region</b>
          <Tag>{place}</Tag>
        </div>
        <Select
          label="Node"
          options={['Hangzhou', 'Shanghai', 'Beijing'].map((label) => ({ label, value: label }))}
          bind:value={place}
        />
      </div>
    </section>
  )
}

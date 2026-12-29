import { Input, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .meter {
    display: flex;
    gap: 6px;
  }
  .meter i {
    flex: 1;
    height: 8px;
    border-radius: 9px;
    background: #f45963;
  }
  .meter i:nth-child(2) {
    background: #ffae3b;
    animation-delay: calc(0.09 * var(--d)) !important;
  }
  .meter i:nth-child(3) {
    background: #e6d74c;
    animation-delay: calc(0.18 * var(--d)) !important;
  }
  .meter i:nth-child(4) {
    background: #1ada9a;
    animation-delay: calc(0.27 * var(--d)) !important;
  }

  .meter i {
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
      scale: 1 1;
    }
  }
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    100% {
      opacity: 0.27;
    }
    28%,
    47%,
    72% {
      opacity: 1;
      filter: brightness(1.22);
    }
    39%,
    58% {
      opacity: 0.45;
    }
  }
`
export function Scene() {
  let value = ''
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <Input
          label="Sample password"
          type="password"
          placeholder="Try 8 characters"
          autocomplete="off"
          bind:value={value}
        />
        <div class="meter">
          {[1, 2, 3, 4].map((k) => (
            <i style={value ? 'animation:none;opacity:' + (value.length >= k * 2 ? 1 : 0.15) : ''} />
          ))}
        </div>
        <div class="split">
          <span>Strength</span>
          <Tag>
            {value ? (value.length >= 8 ? 'Strong' : value.length >= 5 ? 'Fair' : 'Weak') : 'Length and complexity'}
          </Tag>
        </div>
      </div>
    </section>
  )
}

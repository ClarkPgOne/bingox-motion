import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage {
    --warm: #ffad65;
    --aqua: #45e8c1;
    --aura: color-mix(in srgb, var(--ink) 26%, transparent);
  }
  .console {
    display: grid;
    gap: 10px;
    min-width: 200px;
    padding: 13px 16px;
    isolation: isolate;
    background: var(--paper);
    border-top: 4px solid var(--ink);
    box-shadow: 0 10px 32px var(--aura);
    border-radius: 12px;
  }
  .band,
  .node,
  .bay {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    gap: 12px;
    white-space: nowrap;
    line-height: 1.25;
    font-variant-numeric: tabular-nums;
  }
  .bay {
    flex-direction: column;
    gap: 7px;
  }
  .node {
    position: relative;
    border-radius: 9px;
    gap: 4px;
    font-weight: 650;
  }
  .node svg {
    flex: none;
  }
  .copy {
    font-size: 14px;
    padding: 3px 4px;
  }
  .seal {
    color: var(--inktext);
    width: 35px;
    height: 35px;
    background: var(--soft);
    border-radius: 12px;
  }
  .keycap {
    font:
      650 13px/1.25 ui-monospace,
      monospace;
    background: var(--bx-low);
    box-shadow: 0 2px 0 var(--border);
    padding: 6px 8px;
  }
  .field {
    padding: 7px 11px;
    border: 1px solid var(--ink);
    box-shadow: 0 0 0 3px var(--aura);
    min-width: 91px;
    justify-content: flex-start;
  }
  .field i {
    height: 16px;
    width: 2px;
    background: var(--ink);
  }
  .digits {
    color: var(--inktext);
    font-weight: 780;
    font-size: 23px;
    letter-spacing: -0.4px;
  }
  @keyframes phase1 {
    0% {
      filter: blur(4px);
      opacity: 0.2;
    }
    33.33% {
      filter: none;
      opacity: 1;
    }
    66.67% {
      filter: none;
      opacity: 1;
    }
    100% {
      filter: blur(4px);
      opacity: 0.2;
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(34px, 0px) rotate(0deg) scale(2, 1);
    }
    66.67% {
      transform: translate(34px, 0px) rotate(0deg) scale(2, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(3px, 0px) rotate(0deg) scale(0.02, 0.01);
    }
    66.67% {
      transform: translate(3px, 0px) rotate(0deg) scale(0.02, 0.01);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <svg
            width="152"
            height="132"
            viewBox="-82 -68 164 136"
            stroke-linejoin="round"
            stroke-linecap="round"
            overflow="visible"
          >
            <g transform="translate(-35 0)">
              <g class="beat2">
                <rect x="-33" y="-48" width="66" height="96" rx="6" fill="var(--ink)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(35 0)">
              <g class="beat3">
                <rect x="-33" y="-48" width="66" height="96" rx="6" fill="var(--warm)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="eye" size={21} />
              </div>
              <div class="node copy beat1">Solo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

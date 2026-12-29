import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage {
    --warm: #fa7746;
    --aqua: #00bba2;
    --aura: color-mix(in srgb, var(--ink) 26%, transparent);
  }
  .console {
    display: grid;
    gap: 10px;
    min-width: 200px;
    padding: 13px 16px;
    isolation: isolate;
    background: linear-gradient(152deg, var(--paper) 55%, var(--soft));
    border: 1px solid var(--border);
    box-shadow: 0 10px 27px #12123326;
    border-radius: 22px 22px 5px 22px;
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(155deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: right;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-11px, 0px) rotate(-13deg) scale(1, 1);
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
    50% {
      transform: translate(11px, 0px) rotate(13deg) scale(1, 1);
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
  @keyframes phase4 {
    0% {
      opacity: 0.1;
      transform: translateY(-16px);
    }
    25% {
      opacity: 1;
      transform: translateY(4px);
    }
    50% {
      opacity: 1;
      transform: none;
    }
    75% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0.1;
      transform: translateY(-16px);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase5 {
    0% {
      clip-path: inset(0 100% 0 0 round 8px);
    }
    33.33% {
      clip-path: inset(0 round 8px);
    }
    66.67% {
      clip-path: inset(0 round 8px);
    }
    100% {
      clip-path: inset(0 100% 0 0 round 8px);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  ">
            <svg
              width="66"
              height="56"
              viewBox="-33 -28 66 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path d="M-23 13L-27 13" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M-22.22 7.05L-26.08 6.01" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M-19.92 1.5L-23.38 -0.5" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path
                d="M-16.26 -3.26L-19.09 -6.09"
                stroke="var(--inktext)"
                stroke-width="3"
                fill="none"
              />
              <path d="M-11.5 -6.92L-13.5 -10.38" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M-5.95 -9.22L-6.99 -13.08" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M0 -10L0 -14" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M5.95 -9.22L6.99 -13.08" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M11.5 -6.92L13.5 -10.38" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M16.26 -3.26L19.09 -6.09" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M19.92 1.5L23.38 -0.5" stroke="var(--warm)" stroke-width="3" fill="none" />
              <path d="M22.22 7.05L26.08 6.01" stroke="var(--warm)" stroke-width="3" fill="none" />
              <path d="M23 13L27 13" stroke="var(--warm)" stroke-width="3" fill="none" />
              <g class="beat1">
                <path d="M-17 10L0 10" stroke="var(--fg)" stroke-width="3" fill="none" />
              </g>
              <circle cx="0" cy="10" r="4" fill="var(--ink)" />
            </svg>
          </div>
          <div class="node  beat4">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat2">
                <path
                  d="M-32 -21H0V21H-32L-14 0Z"
                  stroke="var(--paper)"
                  stroke-width="1.2"
                  fill="var(--ink)"
                />
              </g>
              <g class="beat3">
                <path
                  d="M0 -21H35L18 0L35 21H0Z"
                  stroke="var(--paper)"
                  stroke-width="1.2"
                  fill="var(--warm)"
                />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="reset" size={21} />
          </div>
          <div class="node keycap beat5">Fallback</div>
        </div>
      </div>
    </section>
  )
}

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
    background: var(--paper);
    border-left: 5px solid var(--ink);
    box-shadow: 0 9px 22px #0203262a;
    border-radius: 6px 16px 16px 6px;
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
      transform: translate(0px, 14px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 34px) rotate(0deg) scale(1, 1);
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
      transform: translate(82px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.13) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.26) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.39) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.52) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.65) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.78) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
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
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  ">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g transform="translate(-38 0)">
                <path d="M0 0L0 0" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-34 0)">
                <path d="M0 -12.62L0 12.62" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-30 0)">
                <path d="M0 11.35L0 -11.35" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-26 0)">
                <path d="M0 -6.18L0 6.18" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-22 0)">
                <path d="M0 4.32L0 -4.32" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-18 0)">
                <path d="M0 1.99L0 -1.99" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-14 0)">
                <path d="M0 14.88L0 -14.88" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-10 0)">
                <path d="M0 14.31L0 -14.31" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-6 0)">
                <path d="M0 -13.8L0 13.8" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(-2 0)">
                <path d="M0 9.45L0 -9.45" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(2 0)">
                <path d="M0 7.6L0 -7.6" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(6 0)">
                <path d="M0 -14.98L0 14.98" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(10 0)">
                <path d="M0 7.37L0 -7.37" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(14 0)">
                <path d="M0 9.03L0 -9.03" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(18 0)">
                <path d="M0 -14.09L0 14.09" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(22 0)">
                <path d="M0 13.95L0 -13.95" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(26 0)">
                <path d="M0 14.99L0 -14.99" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(30 0)">
                <path d="M0 0.4L0 -0.4" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(34 0)">
                <path d="M0 6.06L0 -6.06" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g transform="translate(38 0)">
                <path d="M0 -4.19L0 4.19" stroke="var(--dim)" stroke-width="2.5" fill="none" />
              </g>
              <g class="beat1">
                <rect x="-43" y="-22" width="86" height="4" rx="3" fill="var(--ink)" />
              </g>
              <g class="beat2">
                <rect x="-43" y="-22" width="86" height="4" rx="3" fill="var(--warm)" />
              </g>
              <g class="beat3">
                <circle cx="-41" cy="-16" r="4" fill="var(--warm)" />
              </g>
            </svg>
          </div>
          <div class="node  ">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path d="M-39 0L-24 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <path d="M-18 0L-3 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <path d="M3 0L18 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <path d="M24 0L39 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <g class="beat4">
                <circle cx="-36" cy="-19" r="4" fill="var(--ink)" />
              </g>
              <g class="beat5">
                <circle cx="-24" cy="-19" r="4" fill="var(--warm)" />
              </g>
              <g class="beat6">
                <circle cx="-12" cy="-19" r="4" fill="var(--ink)" />
              </g>
              <g class="beat7">
                <circle cx="0" cy="-19" r="4" fill="var(--warm)" />
              </g>
              <g class="beat8">
                <circle cx="12" cy="-19" r="4" fill="var(--ink)" />
              </g>
              <g class="beat9">
                <circle cx="24" cy="-19" r="4" fill="var(--warm)" />
              </g>
              <g class="beat10">
                <circle cx="36" cy="-19" r="4" fill="var(--ink)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="bolt" size={21} />
          </div>
          <div class="node keycap beat11">Trigger</div>
        </div>
      </div>
    </section>
  )
}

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
    box-shadow:
      0 0 0 1px var(--border),
      0 7px 0 -2px var(--soft),
      0 13px 0 -4px var(--ink),
      0 19px 25px #12002826;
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.04) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.15) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.33) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.59) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.92) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -1.33) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -1.81) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -2.37) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -3) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -3.7) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -4.48) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -5.33) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -6.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase15 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -7.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase16 {
    0% {
      transform: translate(-30px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase17 {
    0% {
      transform: translate(-15px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * -0.2) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase18 {
    0% {
      transform: translate(0px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * -0.4) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase19 {
    0% {
      transform: translate(15px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat19 {
    animation: phase19 var(--d) var(--ease) calc(var(--d) * -0.6) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase20 {
    0% {
      transform: translate(30px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat20 {
    animation: phase20 var(--d) var(--ease) calc(var(--d) * -0.8) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase21 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.92);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.92);
    }
  }
  .beat21 {
    animation: phase21 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase22 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.76);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.76);
    }
  }
  .beat22 {
    animation: phase22 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase23 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.6);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.6);
    }
  }
  .beat23 {
    animation: phase23 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase24 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.44);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.44);
    }
  }
  .beat24 {
    animation: phase24 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase25 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.28);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.28);
    }
  }
  .beat25 {
    animation: phase25 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase26 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.12);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.12);
    }
  }
  .beat26 {
    animation: phase26 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase27 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.28);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.28);
    }
  }
  .beat27 {
    animation: phase27 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase28 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.44);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.44);
    }
  }
  .beat28 {
    animation: phase28 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase29 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.6);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.6);
    }
  }
  .beat29 {
    animation: phase29 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase30 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.76);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.76);
    }
  }
  .beat30 {
    animation: phase30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase31 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.92);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.92);
    }
  }
  .beat31 {
    animation: phase31 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase32 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -19px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat32 {
    animation: phase32 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
              <g transform="translate(-42 0)">
                <g class="beat1">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-36 0)">
                <g class="beat2">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(-30 0)">
                <g class="beat3">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-24 0)">
                <g class="beat4">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-18 0)">
                <g class="beat5">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(-12 0)">
                <g class="beat6">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-6 0)">
                <g class="beat7">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(0 0)">
                <g class="beat8">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(6 0)">
                <g class="beat9">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(12 0)">
                <g class="beat10">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(18 0)">
                <g class="beat11">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(24 0)">
                <g class="beat12">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(30 0)">
                <g class="beat13">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(36 0)">
                <g class="beat14">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(42 0)">
                <g class="beat15">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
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
              <path
                d="M-42 -20H42L10 9V18H-10V9Z"
                stroke="var(--border)"
                stroke-width="2"
                fill="var(--soft)"
              />
              <g class="beat16">
                <circle cx="0" cy="0" r="4" fill="var(--ink)" />
              </g>
              <g class="beat17">
                <circle cx="0" cy="0" r="4" fill="var(--warm)" />
              </g>
              <g class="beat18">
                <circle cx="0" cy="0" r="4" fill="var(--aqua)" />
              </g>
              <g class="beat19">
                <circle cx="0" cy="0" r="4" fill="var(--ink)" />
              </g>
              <g class="beat20">
                <circle cx="0" cy="0" r="4" fill="var(--warm)" />
              </g>
            </svg>
          </div>
        </div>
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
              <rect x="-45" y="-2" width="90" height="4" rx="3" fill="var(--border)" />
              <path d="M-45 -14H45" stroke="var(--border)" stroke-width="2" fill="none" />
              <g class="beat21">
                <rect x="-43" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat22">
                <rect x="-35" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat23">
                <rect x="-27" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat24">
                <rect x="-19" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat25">
                <rect x="-11" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat26">
                <rect x="-3" y="-22" width="6" height="44" rx="3" fill="var(--warm)" />
              </g>
              <g class="beat27">
                <rect x="5" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat28">
                <rect x="13" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat29">
                <rect x="21" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat30">
                <rect x="29" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat31">
                <rect x="37" y="-22" width="6" height="44" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat32">
                <circle cx="0" cy="0" r="4" fill="var(--aqua)" />
              </g>
            </svg>
          </div>
          <div class="node seal ">
            <Icon name="bolt" size={21} />
          </div>
        </div>
      </div>
    </section>
  )
}

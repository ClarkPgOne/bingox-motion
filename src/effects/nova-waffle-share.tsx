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
    background-image: radial-gradient(var(--border) 0.65px, transparent 0.65px);
    background-size: 9px 9px;
    border: 2px solid var(--paper);
    border-radius: 16px;
    box-shadow: 0 14px 16px #080e291b;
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
      opacity: 0;
      transform: scale(0.35) rotate(-20deg);
    }
    20% {
      opacity: 0;
      transform: scale(0.45);
    }
    40% {
      opacity: 1;
      transform: scale(1.18);
    }
    60% {
      opacity: 1;
      transform: scale(1);
    }
    80% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(0.35) rotate(-20deg);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0.01) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0.01) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0.02) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0.02) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0.03) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0.04) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0.04) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * 0.05) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * 0.05) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * 0.06) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase13 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * 0.07) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase14 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * 0.07) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase15 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * 0.08) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase16 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * 0.08) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase17 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * 0.09) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase18 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * 0.1) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase19 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat19 {
    animation: phase19 var(--d) var(--ease) calc(var(--d) * 0.1) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase20 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat20 {
    animation: phase20 var(--d) var(--ease) calc(var(--d) * 0.11) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase21 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat21 {
    animation: phase21 var(--d) var(--ease) calc(var(--d) * 0.11) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase22 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat22 {
    animation: phase22 var(--d) var(--ease) calc(var(--d) * 0.12) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase23 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat23 {
    animation: phase23 var(--d) var(--ease) calc(var(--d) * 0.13) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase24 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat24 {
    animation: phase24 var(--d) var(--ease) calc(var(--d) * 0.13) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase25 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat25 {
    animation: phase25 var(--d) var(--ease) calc(var(--d) * 0.14) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase26 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat26 {
    animation: phase26 var(--d) var(--ease) calc(var(--d) * 0.14) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase27 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat27 {
    animation: phase27 var(--d) var(--ease) calc(var(--d) * 0.15) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase28 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat28 {
    animation: phase28 var(--d) var(--ease) calc(var(--d) * 0.16) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase29 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat29 {
    animation: phase29 var(--d) var(--ease) calc(var(--d) * 0.16) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase30 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat30 {
    animation: phase30 var(--d) var(--ease) calc(var(--d) * 0.17) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase31 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat31 {
    animation: phase31 var(--d) var(--ease) calc(var(--d) * 0.17) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase32 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat32 {
    animation: phase32 var(--d) var(--ease) calc(var(--d) * 0.18) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase33 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat33 {
    animation: phase33 var(--d) var(--ease) calc(var(--d) * 0.19) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase34 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat34 {
    animation: phase34 var(--d) var(--ease) calc(var(--d) * 0.19) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase35 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat35 {
    animation: phase35 var(--d) var(--ease) calc(var(--d) * 0.2) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase36 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat36 {
    animation: phase36 var(--d) var(--ease) calc(var(--d) * 0.2) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase37 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat37 {
    animation: phase37 var(--d) var(--ease) calc(var(--d) * 0.21) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase38 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat38 {
    animation: phase38 var(--d) var(--ease) calc(var(--d) * 0.22) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase39 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat39 {
    animation: phase39 var(--d) var(--ease) calc(var(--d) * 0.22) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase40 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat40 {
    animation: phase40 var(--d) var(--ease) calc(var(--d) * 0.23) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase41 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat41 {
    animation: phase41 var(--d) var(--ease) calc(var(--d) * 0.23) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase42 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat42 {
    animation: phase42 var(--d) var(--ease) calc(var(--d) * 0.24) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase43 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat43 {
    animation: phase43 var(--d) var(--ease) calc(var(--d) * 0.25) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase44 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat44 {
    animation: phase44 var(--d) var(--ease) calc(var(--d) * 0.25) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase45 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat45 {
    animation: phase45 var(--d) var(--ease) calc(var(--d) * 0.26) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase46 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat46 {
    animation: phase46 var(--d) var(--ease) calc(var(--d) * 0.26) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase47 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat47 {
    animation: phase47 var(--d) var(--ease) calc(var(--d) * 0.27) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase48 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat48 {
    animation: phase48 var(--d) var(--ease) calc(var(--d) * 0.28) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase49 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat49 {
    animation: phase49 var(--d) var(--ease) calc(var(--d) * 0.28) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase50 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat50 {
    animation: phase50 var(--d) var(--ease) calc(var(--d) * 0.29) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase51 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat51 {
    animation: phase51 var(--d) var(--ease) calc(var(--d) * 0.29) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase52 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat52 {
    animation: phase52 var(--d) var(--ease) calc(var(--d) * 0.3) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase53 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat53 {
    animation: phase53 var(--d) var(--ease) calc(var(--d) * 0.31) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase54 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat54 {
    animation: phase54 var(--d) var(--ease) calc(var(--d) * 0.31) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase55 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat55 {
    animation: phase55 var(--d) var(--ease) calc(var(--d) * 0.32) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase56 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat56 {
    animation: phase56 var(--d) var(--ease) calc(var(--d) * 0.32) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase57 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat57 {
    animation: phase57 var(--d) var(--ease) calc(var(--d) * 0.33) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase58 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat58 {
    animation: phase58 var(--d) var(--ease) calc(var(--d) * 0.34) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase59 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat59 {
    animation: phase59 var(--d) var(--ease) calc(var(--d) * 0.34) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase60 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat60 {
    animation: phase60 var(--d) var(--ease) calc(var(--d) * 0.35) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase61 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat61 {
    animation: phase61 var(--d) var(--ease) calc(var(--d) * 0.35) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase62 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat62 {
    animation: phase62 var(--d) var(--ease) calc(var(--d) * 0.36) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase63 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat63 {
    animation: phase63 var(--d) var(--ease) calc(var(--d) * 0.37) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase64 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat64 {
    animation: phase64 var(--d) var(--ease) calc(var(--d) * 0.37) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase65 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat65 {
    animation: phase65 var(--d) var(--ease) calc(var(--d) * 0.38) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase66 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat66 {
    animation: phase66 var(--d) var(--ease) calc(var(--d) * 0.38) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase67 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat67 {
    animation: phase67 var(--d) var(--ease) calc(var(--d) * 0.39) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase68 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat68 {
    animation: phase68 var(--d) var(--ease) calc(var(--d) * 0.4) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase69 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat69 {
    animation: phase69 var(--d) var(--ease) calc(var(--d) * 0.4) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase70 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat70 {
    animation: phase70 var(--d) var(--ease) calc(var(--d) * 0.41) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase71 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat71 {
    animation: phase71 var(--d) var(--ease) calc(var(--d) * 0.41) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase72 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat72 {
    animation: phase72 var(--d) var(--ease) calc(var(--d) * 0.42) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase73 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat73 {
    animation: phase73 var(--d) var(--ease) calc(var(--d) * 0.43) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase74 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat74 {
    animation: phase74 var(--d) var(--ease) calc(var(--d) * 0.43) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase75 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat75 {
    animation: phase75 var(--d) var(--ease) calc(var(--d) * 0.44) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase76 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat76 {
    animation: phase76 var(--d) var(--ease) calc(var(--d) * 0.44) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase77 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat77 {
    animation: phase77 var(--d) var(--ease) calc(var(--d) * 0.45) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase78 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat78 {
    animation: phase78 var(--d) var(--ease) calc(var(--d) * 0.46) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <svg
            width="158"
            height="132"
            viewBox="-82 -68 164 136"
            stroke-linejoin="round"
            stroke-linecap="round"
            overflow="visible"
          >
            <g transform="translate(-65 -39)">
              <g class="beat2">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-52 -39)">
              <g class="beat3">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-39 -39)">
              <g class="beat4">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-26 -39)">
              <g class="beat5">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-13 -39)">
              <g class="beat6">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(0 -39)">
              <g class="beat7">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(13 -39)">
              <g class="beat8">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(26 -39)">
              <g class="beat9">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(39 -39)">
              <g class="beat10">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(52 -39)">
              <g class="beat11">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(65 -39)">
              <g class="beat12">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-65 -26)">
              <g class="beat13">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-52 -26)">
              <g class="beat14">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-39 -26)">
              <g class="beat15">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-26 -26)">
              <g class="beat16">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-13 -26)">
              <g class="beat17">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(0 -26)">
              <g class="beat18">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(13 -26)">
              <g class="beat19">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(26 -26)">
              <g class="beat20">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(39 -26)">
              <g class="beat21">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(52 -26)">
              <g class="beat22">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(65 -26)">
              <g class="beat23">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-65 -13)">
              <g class="beat24">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-52 -13)">
              <g class="beat25">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-39 -13)">
              <g class="beat26">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-26 -13)">
              <g class="beat27">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-13 -13)">
              <g class="beat28">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(0 -13)">
              <g class="beat29">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(13 -13)">
              <g class="beat30">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(26 -13)">
              <g class="beat31">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(39 -13)">
              <g class="beat32">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(52 -13)">
              <g class="beat33">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(65 -13)">
              <g class="beat34">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-65 0)">
              <g class="beat35">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-52 0)">
              <g class="beat36">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-39 0)">
              <g class="beat37">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-26 0)">
              <g class="beat38">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-13 0)">
              <g class="beat39">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(0 0)">
              <g class="beat40">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(13 0)">
              <g class="beat41">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(26 0)">
              <g class="beat42">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(39 0)">
              <g class="beat43">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(52 0)">
              <g class="beat44">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(65 0)">
              <g class="beat45">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-65 13)">
              <g class="beat46">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-52 13)">
              <g class="beat47">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-39 13)">
              <g class="beat48">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-26 13)">
              <g class="beat49">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-13 13)">
              <g class="beat50">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(0 13)">
              <g class="beat51">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(13 13)">
              <g class="beat52">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(26 13)">
              <g class="beat53">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(39 13)">
              <g class="beat54">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(52 13)">
              <g class="beat55">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(65 13)">
              <g class="beat56">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-65 26)">
              <g class="beat57">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(-52 26)">
              <g class="beat58">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(-39 26)">
              <g class="beat59">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(-26 26)">
              <g class="beat60">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(-13 26)">
              <g class="beat61">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(0 26)">
              <g class="beat62">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(13 26)">
              <g class="beat63">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(26 26)">
              <g class="beat64">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(39 26)">
              <g class="beat65">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(52 26)">
              <g class="beat66">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(65 26)">
              <g class="beat67">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--warm)" />
              </g>
            </g>
            <g transform="translate(-65 39)">
              <g class="beat68">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(-52 39)">
              <g class="beat69">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(-39 39)">
              <g class="beat70">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(-26 39)">
              <g class="beat71">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(-13 39)">
              <g class="beat72">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(0 39)">
              <g class="beat73">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(13 39)">
              <g class="beat74">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(26 39)">
              <g class="beat75">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(39 39)">
              <g class="beat76">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(52 39)">
              <g class="beat77">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
            <g transform="translate(65 39)">
              <g class="beat78">
                <rect x="-5" y="-5" width="10" height="10" rx="3" fill="var(--border)" />
              </g>
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="grid" size={21} />
              </div>
              <div class="node digits beat1">71%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

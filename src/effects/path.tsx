export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  svg {
    width: 80cqw;
    overflow: visible;
  }
  path {
    fill: none;
    stroke: var(--ink);
    stroke-width: 5;
    stroke-linecap: round;
    stroke-dasharray: 1;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    from {
      stroke-dashoffset: 0.96;
    }
    to {
      stroke-dashoffset: 0;
    }
  }
`

export function Scene() {
  return (
    <svg viewBox="0 0 240 100">
      <path pathLength="1" d="M5 87C55 87 72 0 39 13S50 94 104 68S158 6 135 15 160 102 235 14" />
    </svg>
  )
}

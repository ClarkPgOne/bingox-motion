export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    display: grid;
    place-items: center;
    position: relative;
    width: 24cqw;
    height: 24cqw;
  }
  i,
  b {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  div {
    width: 42cqw;
  }
  svg {
    width: 100%;
    stroke: var(--ink);
    stroke-width: 10;
    stroke-linecap: round;
    fill: none;
  }
  path {
    opacity: 0.14;
  }
  path + path {
    stroke-dasharray: 29 71;
    opacity: 1;
    animation: trace var(--d) linear infinite;
  }
  @keyframes trace {
    to {
      stroke-dashoffset: -100;
    }
  }
`

export function Scene() {
  return (
    <div>
      <svg viewBox="0 0 160 80">
        <path d="M80 40 C165 -70 165 150 80 40 S-5 150 80 40Z" pathLength="100" />
        <path d="M80 40 C165 -70 165 150 80 40 S-5 150 80 40Z" pathLength="100" />
      </svg>
    </div>
  )
}

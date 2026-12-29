export const css = /* css */ `
  .view {
    background: #0b1432;
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  svg {
    width: 85cqw;
    display: block;
    overflow: visible;
  }
  text {
    font: 900 98px Arial;
    letter-spacing: -3px;
    fill: none;
    stroke: var(--ink);
    stroke-width: 2;
    opacity: 0.25;
  }
  text + text {
    opacity: 1;
    stroke: white;
    stroke-dasharray: 55 135;
    filter: drop-shadow(0 0 3px var(--ink));
    animation: chase var(--d) linear infinite;
  }
  @keyframes chase {
    to {
      stroke-dashoffset: -380;
    }
  }
`

export function Scene() {
  return (
    <h2>
      <svg viewBox="0 0 270 100">
        <text x="135" y="80" text-anchor="middle">
          RUN
        </text>
        <text x="135" y="80" text-anchor="middle">
          RUN
        </text>
      </svg>
    </h2>
  )
}

export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    border-radius: 4cqw;
    background: white;
    width: 60cqw;
    height: 36cqw;
    box-shadow: 0 3cqw 8cqw #1324491c;
    color: #232942;
    overflow: hidden;
    padding: 5cqw;
    font-size: 4cqw;
  }
  b {
    display: block;
  }
  i {
    display: block;
    font-style: normal;
  }
  svg {
    display: block;
    width: 100%;
  }
  small {
    font-size: 3cqw;
    font-weight: 500;
    color: #7b8498;
  }
  article {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: end;
    padding-right: 6cqw;
  }
  svg {
    width: 26cqw;
    position: absolute;
    left: 4cqw;
    rotate: -90deg;
    stroke-width: 11;
    fill: none;
    stroke: #f2eff8;
  }
  circle + circle {
    stroke: var(--ink);
    stroke-dasharray: 271;
    stroke-linecap: round;
    animation: chart var(--d) var(--ease) infinite;
  }
  b {
    font-size: 8cqw;
    color: var(--ink);
  }
  small {
    font-size: 4cqw;
  }
  @keyframes chart {
    0%,
    100% {
      stroke-dashoffset: 267;
    }
    48%,
    76% {
      stroke-dashoffset: 76;
    }
  }
`

export function Scene() {
  return (
    <article>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="43" />
        <circle cx="50" cy="50" r="43" />
      </svg>
      <b>72%</b>
      <small>Usage</small>
    </article>
  )
}

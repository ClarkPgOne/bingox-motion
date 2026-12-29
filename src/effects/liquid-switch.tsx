export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.3cqw;
    min-width: 43cqw;
    height: 15cqw;
    padding: 0 5cqw;
    background: var(--ink);
    color: white;
    font-weight: 600;
    font-size: 4.7cqw;
    letter-spacing: -0.12cqw;
    border-radius: 4cqw;
    box-shadow: 0 2cqw 6cqw color-mix(in srgb, var(--ink) 23%, transparent);
    isolation: isolate;
    white-space: nowrap;
  }
  svg {
    width: 6cqw;
    flex: none;
  }
  b,
  i,
  em {
    position: absolute;
    display: grid;
    place-items: center;
    font-style: normal;
  }
  div {
    min-width: 40cqw;
    height: 20cqw;
    border-radius: 25cqw;
    animation: toggle var(--d) var(--ease) infinite;
  }
  i,
  b {
    background: white;
    border-radius: 10cqw;
    width: 16cqw;
    height: 16cqw;
    animation: drop var(--d) var(--ease) infinite;
  }
  b {
    animation-delay: calc(var(--d) * -0.055);
    height: 12cqw;
  }
  @keyframes drop {
    0%,
    12%,
    90%,
    100% {
      translate: -10cqw;
    }
    28%,
    74% {
      scale: 1.4 0.76;
    }
    39%,
    62% {
      translate: 10cqw;
      scale: 1;
    }
  }
  @keyframes toggle {
    0%,
    15%,
    90%,
    100% {
      background: #a8b8d3;
    }
    37%,
    65% {
      background: var(--ink);
    }
  }
`

export function Scene() {
  return (
    <div>
      <i />
      <b />
    </div>
  )
}

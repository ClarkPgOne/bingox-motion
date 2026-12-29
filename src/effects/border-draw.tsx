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
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    color: var(--ink);
    animation: fill var(--d) var(--ease) infinite;
  }
  i,
  b {
    inset: 0;
    border: solid var(--ink);
    border-width: 0.68cqw 0 0 0.68cqw;
    animation: draw var(--d) var(--ease) infinite;
  }
  b {
    rotate: 180deg;
  }
  @keyframes draw {
    0%,
    100% {
      clip-path: inset(0 73% 69% 0);
    }
    35%,
    73% {
      clip-path: inset(0);
    }
  }
  @keyframes fill {
    0%,
    31%,
    82%,
    100% {
      color: var(--ink);
      background: transparent;
    }
    48%,
    68% {
      background: var(--ink);
      color: white;
    }
  }
`

export function Scene() {
  return (
    <div>
      Connect
      <i />
      <b />
    </div>
  )
}

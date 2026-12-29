export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  code {
    color: #123971;
    display: block;
    white-space: nowrap;
    font:
      600 10cqw/1.25 Menlo,
      monospace;
    overflow: hidden;
    border-right: 0.55cqw solid var(--ink);
    animation:
      type var(--d) steps(9) infinite,
      blink 0.72s step-end infinite;
  }
  @keyframes type {
    0%,
    100% {
      width: 0;
    }
    48%,
    76% {
      width: 9.15ch;
    }
  }
  @keyframes blink {
    50% {
      border-color: transparent;
    }
  }
`

export function Scene() {
  return <code>Hello, BX</code>
}

export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
    color: white;
    background: var(--ink);
    border-radius: 5cqw;
    min-width: 42cqw;
    height: 15cqw;
    padding: 0 5cqw;
    font:
      650 4.5cqw Arial,
      sans-serif;
    position: relative;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 24%, transparent);
  }
  svg {
    display: block;
    width: 7cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  section {
    border-radius: 12cqw;
  }
  b {
    animation: switch var(--d) var(--ease) infinite;
  }
  b + b {
    animation-delay: calc(var(--d) * -0.5);
  }
  @keyframes switch {
    0%,
    23%,
    100% {
      translate: -6cqw;
      scale: 1.2;
    }
    41%,
    76% {
      translate: 10cqw;
      scale: 0.8;
      opacity: 0.48;
    }
    31% {
      translate: 0 -4cqw;
      opacity: 0;
    }
    89% {
      translate: 0 4cqw;
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>ZH</b>
      <b>EN</b>
    </section>
  )
}

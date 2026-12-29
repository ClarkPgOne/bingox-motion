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
  i {
    width: 9cqw;
    height: 5.7cqw;
    border: 1cqw solid white;
    border-radius: 5cqw;
    --s: 1;
    animation: join var(--d) var(--ease) infinite;
  }
  i:first-child {
    --s: -1;
  }
  b {
    top: -0.5cqw;
    animation: star var(--d) var(--ease) infinite;
  }
  @keyframes join {
    0%,
    100% {
      translate: calc(var(--s) * 13cqw);
      rotate: calc(var(--s) * 51deg);
    }
    36%,
    78% {
      translate: calc(var(--s) * 3cqw);
      rotate: 0deg;
    }
  }
  @keyframes star {
    0%,
    29%,
    68%,
    100% {
      scale: 0;
    }
    43% {
      scale: 1.35;
      rotate: 90deg;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i />
      <i />
      <b>✦</b>
    </section>
  )
}

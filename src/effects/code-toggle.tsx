export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    width: 45cqw;
    height: 15cqw;
    border-radius: 5cqw;
    background: var(--ink);
    color: #fff;
    position: relative;
    display: grid;
    place-items: center;
    font-weight: 650;
    font-size: 4.7cqw;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 23%, transparent);
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
  }
  svg {
    width: 6cqw;
    display: block;
  }
  section {
    background: #152637;
    color: var(--ink);
    font: 700 13cqw monospace;
    width: 31cqw;
    height: 18cqw;
  }
  b {
    --dir: -1;
    animation: angle var(--d) var(--ease) infinite;
  }
  b:last-child {
    --dir: 1;
  }
  em {
    font-size: 10cqw;
    animation: slash var(--d) var(--ease) infinite;
  }
  @keyframes angle {
    0%,
    100% {
      translate: calc(var(--dir) * 3cqw);
    }
    42%,
    73% {
      translate: calc(var(--dir) * 8cqw);
    }
  }
  @keyframes slash {
    0%,
    20%,
    100% {
      scale: 0;
      rotate: 110deg;
    }
    40%,
    75% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>‹</b>
      <em>/</em>
      <b>›</b>
    </section>
  )
}

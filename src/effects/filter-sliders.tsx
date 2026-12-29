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
    width: 24cqw;
    height: 20cqw;
  }
  i {
    width: 14cqw;
    height: 0.8cqw;
    border-radius: 4cqw;
    background: #fff8;
    top: calc(5cqw + var(--i) * 4.5cqw);
  }
  i:before {
    content: '';
    position: absolute;
    width: 3cqw;
    height: 3cqw;
    border-radius: 50%;
    background: white;
    animation: tune var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.22);
  }
  b {
    width: 5cqw;
    height: 5cqw;
    right: -1cqw;
    top: -1cqw;
    border-radius: 50%;
    border: 0.7cqw solid white;
    background: #ff7c61;
    animation: dot var(--d) var(--ease) infinite;
  }
  @keyframes tune {
    0%,
    100% {
      translate: -5cqw;
    }
    50% {
      translate: 5cqw;
    }
  }
  @keyframes dot {
    0%,
    100% {
      scale: 0;
    }
    28%,
    76% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <b />
    </section>
  )
}

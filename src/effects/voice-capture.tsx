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
    border-radius: 12cqw;
    animation: width var(--d) var(--ease) infinite;
  }
  i {
    width: 7cqw;
    height: 7cqw;
    background: white;
    border-radius: 50%;
    animation: mic var(--d) var(--ease) infinite;
  }
  b {
    width: 1.2cqw;
    border-radius: 2cqw;
    height: 6cqw;
    left: calc(22cqw + (var(--i) - 4) * 3cqw);
    background: white;
    animation: voice var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.009);
  }
  @keyframes width {
    0%,
    10%,
    100% {
      width: 15cqw;
    }
    26%,
    88% {
      width: 45cqw;
    }
  }
  @keyframes mic {
    31%,
    86% {
      scale: 0;
    }
  }
  @keyframes voice {
    0%,
    19%,
    94%,
    100% {
      scale: 0;
    }
    32%,
    51%,
    68%,
    84% {
      scale: 1 1.4;
    }
    40%,
    59%,
    76% {
      scale: 1 0.27;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i />
      {Array.from({ length: 9 }, (_, i) => (
        <b style={'--i:' + i}></b>
      ))}
    </section>
  )
}

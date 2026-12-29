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
    width: 22cqw;
    height: 20cqw;
    background: white;
    color: var(--ink);
  }
  i {
    height: 1.3cqw;
    border-radius: 1cqw;
    width: 8cqw;
    background: currentColor;
    left: 4cqw;
    top: calc(5cqw + var(--i) * 4.3cqw);
    transform-origin: left;
    animation: resize var(--d) var(--ease) infinite;
  }
  b {
    right: 1.8cqw;
    animation: flip var(--d) var(--ease) infinite;
  }
  svg {
    width: 9cqw;
    stroke-width: 3;
  }
  @keyframes resize {
    0%,
    100% {
      scale: calc(1 - var(--i) * 0.29) 1;
    }
    44%,
    73% {
      scale: calc(0.42 + var(--i) * 0.29) 1;
    }
  }
  @keyframes flip {
    45%,
    73% {
      rotate: 180deg;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <b>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M12 2v20m-7-7 7 7 7-7" />
        </svg>
      </b>
    </section>
  )
}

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
    width: 38cqw;
    height: 17cqw;
    overflow: hidden;
  }
  i,
  b {
    width: 12cqw;
    height: 8cqw;
    background: white;
    animation: fly var(--d) var(--ease) infinite;
  }
  b {
    background: #ffccb0;
    animation: wing var(--d) var(--ease) infinite;
  }
  span {
    animation: sent var(--d) var(--ease) infinite;
  }
  @keyframes fly {
    0%,
    10%,
    100% {
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    }
    34% {
      clip-path: polygon(0 40%, 100% 0, 76% 100%, 52% 72%);
      translate: 0;
    }
    56%,
    88% {
      translate: 31cqw -15cqw;
      clip-path: polygon(0 40%, 100% 0, 76% 100%, 52% 72%);
    }
  }
  @keyframes wing {
    0%,
    10%,
    100% {
      clip-path: polygon(0 0, 100% 0, 50% 58%);
    }
    34% {
      clip-path: polygon(42% 65%, 100% 0, 54% 78%);
      translate: 0;
    }
    56%,
    88% {
      translate: 31cqw -15cqw;
      clip-path: polygon(42% 65%, 100% 0, 54% 78%);
    }
  }
  @keyframes sent {
    0%,
    49%,
    95%,
    100% {
      opacity: 0;
    }
    60%,
    82% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i />
      <b />
      <span>Sent ✓</span>
    </section>
  )
}

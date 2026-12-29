export const css = /* css */ `
  .view {
    background: #dcebe7;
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
    width: 61cqw;
    overflow: hidden;
  }
  i {
    left: 1.6cqw;
    background: #8ff2b6;
    color: var(--ink);
    border-radius: 50%;
    width: 11.8cqw;
    height: 11.8cqw;
    font-size: 9cqw;
    animation: slide var(--d) var(--ease) infinite;
  }
  i:before {
    content: '';
    background: #8ff2b6;
    position: absolute;
    inset: 0 65% 0 -55cqw;
  }
  b {
    color: var(--ink);
    animation: paid var(--d) var(--ease) infinite;
  }
  @keyframes slide {
    0%,
    15%,
    100% {
      translate: 0;
    }
    54%,
    79% {
      translate: 46cqw;
    }
  }
  @keyframes paid {
    0%,
    44%,
    86%,
    100% {
      opacity: 0;
    }
    57%,
    75% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <span>Pay  ¥ 68</span>
      <i>›</i>
      <b>Paid ✓</b>
    </section>
  )
}

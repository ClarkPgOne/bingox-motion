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
    animation: open var(--d) var(--ease) infinite;
  }
  section:after {
    content: '';
    position: absolute;
    bottom: -3cqw;
    left: 6cqw;
    background: var(--ink);
    width: 6cqw;
    height: 6cqw;
    clip-path: polygon(0 0, 100% 0, 0 100%);
  }
  b {
    gap: 1.3cqw;
  }
  i {
    position: relative;
    width: 2.5cqw;
    height: 2.5cqw;
    background: white;
    border-radius: 50%;
    animation: talk var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * 0.045);
  }
  span {
    animation: reply var(--d) var(--ease) infinite;
  }
  @keyframes open {
    0%,
    49%,
    100% {
      width: 25cqw;
    }
    64%,
    82% {
      width: 38cqw;
    }
  }
  @keyframes talk {
    0%,
    22%,
    42% {
      scale: 0.65;
    }
    11%,
    33% {
      scale: 1.15;
    }
    54%,
    100% {
      scale: 0;
    }
  }
  @keyframes reply {
    0%,
    60%,
    96%,
    100% {
      opacity: 0;
    }
    67%,
    84% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>
        {Array.from({ length: 3 }, (_, i) => (
          <i style={'--i:' + i}></i>
        ))}
      </b>
      <span>Reply</span>
    </section>
  )
}

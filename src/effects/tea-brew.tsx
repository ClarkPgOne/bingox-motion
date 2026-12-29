export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    display: grid;
    place-items: center;
    width: 40cqw;
    height: 33cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  b {
    width: 20cqw;
    height: 16cqw;
    border: 0.9cqw solid var(--ink);
    border-top: none;
    border-radius: 0 0 6cqw 6cqw;
    top: 12cqw;
  }
  b:after {
    content: '';
    position: absolute;
    right: -6cqw;
    top: 1cqw;
    width: 5cqw;
    height: 8cqw;
    border: 0.9cqw solid var(--ink);
    border-left: 0;
    border-radius: 0 6cqw 6cqw 0;
  }
  em {
    position: absolute;
    top: 17cqw;
    width: 18cqw;
    height: 10cqw;
    border-radius: 0 0 5cqw 5cqw;
    background: var(--ink);
    animation: steep var(--d) var(--ease) infinite;
  }
  i {
    width: 5cqw;
    height: 6cqw;
    background: #f7bf74;
    top: 7cqw;
    animation: dip var(--d) var(--ease) infinite;
  }
  i:before {
    content: '';
    width: 0.5cqw;
    position: absolute;
    left: 50%;
    height: 11cqw;
    background: var(--ink);
    bottom: 100%;
  }
  @keyframes dip {
    50% {
      translate: 0 11cqw;
      rotate: 14deg;
    }
  }
  @keyframes steep {
    0%,
    100% {
      opacity: 0.1;
    }
    65% {
      opacity: 0.68;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      <i />
      <em />
    </section>
  )
}

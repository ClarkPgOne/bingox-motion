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
  i {
    top: 12cqw;
    height: 17cqw;
    width: 1cqw;
    background: var(--ink);
    transform-origin: top;
    animation: swing var(--d) var(--ease) infinite;
  }
  i:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: -2cqw;
    background: var(--ink);
    border-radius: 50%;
    width: 5cqw;
    height: 5cqw;
  }
  b {
    top: 2cqw;
    width: 18cqw;
    height: 18cqw;
    border: 0.95cqw solid var(--ink);
    background: #fff;
    border-radius: 50%;
    animation: tick var(--d) linear infinite;
  }
  b:after {
    content: '';
    position: absolute;
    left: 7.6cqw;
    bottom: 8cqw;
    width: 1cqw;
    height: 6cqw;
    background: var(--ink);
  }
  @keyframes swing {
    0%,
    100% {
      rotate: -38deg;
    }
    50% {
      rotate: 38deg;
    }
  }
  @keyframes tick {
    to {
      rotate: 360deg;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i />
      <b />
    </section>
  )
}

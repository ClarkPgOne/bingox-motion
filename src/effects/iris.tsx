export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    isolation: isolate;
    width: 66cqw;
    height: 40cqw;
    border-radius: 3cqw;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw #14234b15;
    background: white;
    display: grid;
    place-items: center;
  }
  section > b {
    display: grid;
    position: absolute;
    inset: 0;
    place-items: center;
    background: var(--ink);
    color: white;
    animation: move var(--d) var(--ease) infinite;
  }
  b,
  section {
    font: 700 10cqw Arial;
    letter-spacing: -0.5cqw;
  }
  @keyframes move {
    0%,
    16% {
      clip-path: circle(0 at 90% 15%);
    }
    48%,
    66% {
      clip-path: circle(125% at 75% 50%);
    }
    97%,
    100% {
      clip-path: circle(0 at 10% 85%);
    }
  }
`

export function Scene() {
  return (
    <section>
      01<b>02</b>
    </section>
  )
}

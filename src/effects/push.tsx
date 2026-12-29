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
  b {
    box-shadow: -2cqw 0 4cqw #12244919;
  }
  @keyframes move {
    0%,
    15%,
    100% {
      transform: translateX(105%);
    }
    43%,
    68% {
      transform: translateX(0);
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

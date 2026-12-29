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
  section {
    font-size: 0;
    background: #f6e5dd;
  }
  section > b {
    inset: 17% 19%;
    border-radius: 2cqw;
    font: 600 4.3cqw Arial;
    color: transparent;
    background: white;
    box-shadow: 0 3cqw 4cqw #49200514;
  }
  b:after {
    content: 'Confirm';
    position: absolute;
    color: var(--ink);
  }
  @keyframes move {
    0%,
    10%,
    92%,
    100% {
      transform: scale(0.52);
      opacity: 0;
    }
    29% {
      transform: scale(1.08);
      opacity: 1;
    }
    38%,
    72% {
      transform: scale(1);
      opacity: 1;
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

export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  section {
    background: linear-gradient(#1d1750, #ef83c4 53%, #322562 55%, #171032);
    perspective: 20cqw;
  }
  section:before {
    content: '';
    position: absolute;
    left: 40%;
    top: 23%;
    width: 20cqw;
    aspect-ratio: 1;
    background: linear-gradient(#ffe591, #ff799e);
    border-radius: 50%;
  }
  section:after {
    content: '';
    position: absolute;
    inset: 43% -100% -43%;
    transform: rotateX(61deg);
    background:
      linear-gradient(90deg, var(--ink) 0.4cqw, transparent 0.4cqw),
      linear-gradient(var(--ink) 0.4cqw, transparent 0.4cqw), #1c1742;
    background-size: 10cqw 8cqw;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    to {
      background-position: 0 8cqw;
    }
  }
`

export function Scene() {
  return <section />
}

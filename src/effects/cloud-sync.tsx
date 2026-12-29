export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    width: 30cqw;
    height: 30cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  b,
  i {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  b {
    position: relative;
    width: 28cqw;
    height: 12cqw;
    translate: 0 -1cqw;
    border-radius: 9cqw;
    animation: breathe var(--d) var(--ease) infinite;
  }
  b:before,
  b:after {
    content: '';
    border-radius: 50%;
    position: absolute;
    background: var(--ink);
    width: 13cqw;
    height: 13cqw;
    left: 8cqw;
    top: -7cqw;
  }
  b:after {
    width: 9cqw;
    height: 9cqw;
    left: 4cqw;
    top: -4cqw;
  }
  i {
    width: 2.6cqw;
    z-index: 1;
    aspect-ratio: 1;
    border-radius: 0.6cqw;
    translate: calc((var(--i) - 1) * 5cqw);
    animation: send var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.19);
  }
  @keyframes send {
    0% {
      transform: translateY(16cqw);
      opacity: 0;
    }
    25% {
      opacity: 1;
    }
    40% {
      background: var(--ink);
    }
    60% {
      background: white;
      opacity: 1;
    }
    85%,
    100% {
      transform: translateY(-6cqw);
      background: white;
      opacity: 0;
    }
  }
  @keyframes breathe {
    55% {
      scale: 1.11;
    }
  }
`

export function Scene() {
  return (
    <div>
      <b />
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}

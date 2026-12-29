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
    width: 7cqw;
    height: 7cqw;
    border-radius: 50% 50% 50% 0;
    rotate: 135deg;
    animation: drop var(--d) var(--ease) infinite;
  }
  i {
    width: 8cqw;
    height: 8cqw;
    translate: 0 9cqw;
    border-radius: 50%;
    background: none;
    border: 1cqw solid var(--ink);
    animation: ring var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.09);
  }
  @keyframes drop {
    0% {
      translate: 0 -16cqw;
      scale: 0.1;
    }
    18% {
      translate: 0 -12cqw;
      scale: 1;
    }
    49% {
      translate: 0 9cqw;
      scale: 1;
    }
    56%,
    100% {
      translate: 0 9cqw;
      scale: 0;
    }
  }
  @keyframes ring {
    0%,
    43% {
      scale: 0;
    }
    47% {
      opacity: 1;
    }
    90%,
    100% {
      scale: 4 1.5;
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <div>
      <b />
      {Array.from({ length: 2 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}

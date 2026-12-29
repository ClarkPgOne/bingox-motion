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
  div.cursor {
    position: absolute;
    left: 50%;
    top: 50%;
    pointer-events: none;
    animation: demo var(--d) var(--ease) infinite;
    transition: transform 0.11s ease-out;
  }
  .view[data-over] .cursor {
    animation: none;
    transform: translate(calc(var(--x) * 50cqw), calc(var(--y) * 30cqw));
  }
  @keyframes demo {
    0%,
    100% {
      transform: translate(-20cqw, 6cqw);
    }
    32% {
      transform: translate(2cqw, -9cqw);
    }
    66% {
      transform: translate(18cqw, 4cqw);
    }
  }
  i {
    display: block;
    position: absolute;
    width: 18cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    border: 0.45cqw solid var(--ink);
  }
  .view {
    background: #111937;
  }
  i {
    width: calc((17 - var(--i)) * 1cqw);
    border: 0.38cqw solid var(--ink);
    opacity: calc(1 - var(--i) * 0.068);
    box-shadow: 0 0 2cqw var(--ink);
    animation: twirl var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.021);
  }
  @keyframes twirl {
    0%,
    100% {
      transform: translate(-50%, -50%) rotate(0) translateX(calc(var(--i) * 1.5cqw));
    }
    50% {
      transform: translate(-50%, -50%) rotate(1turn) translateX(calc(var(--i) * 1.5cqw));
    }
  }
`

export function Scene() {
  return (
    <section>
      <div class="cursor">
        {Array.from({ length: 14 }, (_, i) => (
          <i style={`--i:${i}`} />
        ))}
      </div>
    </section>
  )
}

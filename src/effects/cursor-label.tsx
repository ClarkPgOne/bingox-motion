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
  div.cursor:before {
    content: '';
    display: block;
    width: 6cqw;
    aspect-ratio: 0.85;
    background: var(--ink);
    clip-path: polygon(0 0, 100% 58%, 52% 65%, 27% 100%);
  }
  b {
    display: block;
    position: absolute;
    top: 5cqw;
    left: 5cqw;
    font-size: 3.8cqw;
    background: var(--ink);
    color: white;
    padding: 2cqw 3cqw;
    border-radius: 1cqw 3cqw 3cqw 3cqw;
  }
`

export function Scene() {
  return (
    <section>
      <div class="cursor">
        <b>Design</b>
      </div>
    </section>
  )
}

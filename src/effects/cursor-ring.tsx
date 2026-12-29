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
  i {
    width: 13cqw;
  }
  b {
    position: absolute;
    background: var(--ink);
    width: 2.8cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
  div.cursor {
    transition: transform 0.24s ease-out;
  }
`

export function Scene() {
  return (
    <section>
      <div class="cursor">
        <i />
        <b />
      </div>
    </section>
  )
}

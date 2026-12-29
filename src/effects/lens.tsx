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
  section {
    background: repeating-linear-gradient(
      55deg,
      #fff 0 6cqw,
      var(--ink) 6cqw 11cqw,
      #f98597 11cqw 16cqw
    );
  }
  i {
    width: 34cqw;
    background: linear-gradient(140deg, #fff9, #fff1);
    border: 0.7cqw solid #fff9;
    box-shadow: 0 3cqw 6cqw #26235437;
    backdrop-filter: blur(1.8cqw) saturate(190%);
  }
`

export function Scene() {
  return (
    <section>
      <div class="cursor">
        <i />
      </div>
    </section>
  )
}

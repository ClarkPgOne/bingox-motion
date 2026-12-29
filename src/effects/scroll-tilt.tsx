export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    width: 72cqw;
    height: 42cqw;
    border-radius: 3cqw;
    background: white;
    position: relative;
    overflow: hidden;
    color: #222537;
    box-shadow: 0 1.8cqw 4cqw #24385912;
  }
  i,
  b,
  em {
    position: absolute;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  article {
    background: #1b1930;
  }
  section {
    animation: move var(--d) linear infinite;
  }
  b {
    display: grid;
    place-items: center;
    width: 43cqw;
    height: 25cqw;
    margin: 9cqw auto;
    font-size: 6cqw;
    position: relative;
    color: white;
    background: var(--ink);
    border-radius: 3cqw;
    filter: hue-rotate(calc(80deg * var(--i)));
    animation: tilt var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.3);
    animation-fill-mode: backwards;
  }
  @keyframes tilt {
    0% {
      rotate: 0deg;
    }
    25%,
    100% {
      rotate: -20deg;
    }
  }
  @keyframes move {
    to {
      translate: 0 -102cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section>
        {Array.from({ length: 4 }, (_, i) => (
          <b style={'--i:' + i}>BingoX</b>
        ))}
      </section>
    </article>
  )
}

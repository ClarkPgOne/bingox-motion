export const css = /* css */ `
  .view {
    background: #f3f5fc;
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
    display: flex;
    gap: 2cqw;
    justify-content: center;
    background: transparent;
    box-shadow: none;
  }
  section {
    flex: 1;
    animation: rise var(--d) linear infinite;
  }
  section + section {
    animation-direction: reverse;
    filter: hue-rotate(130deg);
  }
  i {
    display: block;
    position: relative;
    height: 23cqw;
    margin: 0 0 2cqw;
    border-radius: 2cqw;
    background:
      radial-gradient(circle at 66% 45%, #ffe48e 0 4cqw, transparent 4.2cqw),
      repeating-radial-gradient(circle at 15% 95%, #ffffff28 0 1.4cqw, transparent 1.4cqw 3cqw),
      linear-gradient(130deg, var(--ink), #2347a4);
    filter: hue-rotate(calc(var(--i) * 72deg));
  }
  @keyframes rise {
    to {
      translate: 0 -78cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section>
        {Array.from({ length: 5 }, (_, i) => (
          <i style={'--i:' + i}></i>
        ))}
      </section>
      <section>
        {Array.from({ length: 5 }, (_, i) => (
          <i style={'--i:' + i}></i>
        ))}
      </section>
    </article>
  )
}

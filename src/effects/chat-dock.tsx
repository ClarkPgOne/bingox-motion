export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    overflow: hidden;
    width: 76cqw;
    height: 43cqw;
    border-radius: 3cqw;
    background: #fff;
    box-shadow: 0 2cqw 4cqw #17358914;
    color: #1c2539;
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
  }
  article {
    background: #eef0fa;
  }
  i {
    left: 5cqw;
    top: calc(3cqw + var(--i) * 10cqw);
    width: 7cqw;
    height: 7cqw;
    background:
      radial-gradient(circle at 50% 37%, #fff 20%, transparent 21%),
      radial-gradient(circle at 50% 103%, #fff 37%, transparent 38%), var(--ink);
    border-radius: 50%;
    filter: hue-rotate(calc(70deg * var(--i)));
    animation: group var(--d) linear infinite;
  }
  i:after {
    content: '';
    position: absolute;
    left: 11cqw;
    width: calc(41cqw - var(--i) * 4cqw);
    height: 7cqw;
    border-radius: 1cqw;
    background: white;
    animation: bubble var(--d) linear infinite;
  }
  @keyframes group {
    to {
      translate: calc(20cqw + var(--i) * 6cqw) calc(14cqw - var(--i) * 10cqw);
      scale: 1.4;
    }
  }
  @keyframes bubble {
    to {
      opacity: 0;
      scale: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <b />
    </article>
  )
}

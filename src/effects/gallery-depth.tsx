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
    background: #202139;
  }
  i {
    width: 24cqw;
    height: 32cqw;
    left: 26cqw;
    top: 5cqw;
    background:
      radial-gradient(circle at 40% 42%, #fff7d0 25%, transparent 26%),
      linear-gradient(28deg, #222558 31%, transparent 32%), linear-gradient(var(--ink), #ffb86f);
    border-radius: 1.2cqw;
    filter: hue-rotate(calc(var(--i) * 72deg));
    z-index: calc(4 - var(--i));
    animation: depth var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.25);
  }
  @keyframes depth {
    0% {
      scale: 0.12;
      opacity: 0;
    }
    58% {
      scale: 0.88;
      translate: -13cqw;
      opacity: 1;
    }
    83% {
      scale: 1.1;
      translate: 12cqw;
      opacity: 1;
    }
    100% {
      scale: 2;
      translate: 53cqw;
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </article>
  )
}

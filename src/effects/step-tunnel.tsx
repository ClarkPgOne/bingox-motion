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
    background: #111b35;
  }
  i {
    left: calc(4cqw + var(--i) * 14cqw);
    background: var(--ink);
    height: 12cqw;
    width: 12cqw;
    border-radius: 2cqw;
    filter: hue-rotate(calc(var(--i) * 21deg));
    top: 15cqw;
    animation: steps var(--d) linear infinite;
  }
  i:after {
    content: '↗';
    color: white;
    font-size: 7cqw;
    position: absolute;
    left: 2.6cqw;
    top: 1.2cqw;
  }
  @keyframes steps {
    to {
      translate: 0 calc(14cqw - var(--i) * 7cqw);
      rotate: 45deg;
    }
  }
`

export function Scene() {
  return (
    <article>
      {Array.from({ length: 5 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </article>
  )
}

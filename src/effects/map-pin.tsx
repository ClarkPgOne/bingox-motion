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
    background:
      repeating-linear-gradient(125deg, transparent 0 12cqw, white 12cqw 14cqw),
      repeating-linear-gradient(35deg, #c7e5ce 0 9cqw, #f1f7e6 9cqw 11cqw);
    animation: pan var(--d) linear infinite;
  }
  i {
    width: 9cqw;
    height: 9cqw;
    left: calc(12cqw + var(--i) * 19cqw);
    top: 18cqw;
    border-radius: 50% 50% 50% 0;
    rotate: -45deg;
    animation: drop var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * 0.26);
    animation-fill-mode: backwards;
  }
  i:after {
    content: '';
    position: absolute;
    inset: 2.5cqw;
    background: white;
    border-radius: 50%;
  }
  i:nth-child(2) {
    top: 8cqw;
    background: #f57138;
  }
  @keyframes pan {
    to {
      background-position:
        0 12cqw,
        0 12cqw;
    }
  }
  @keyframes drop {
    from {
      translate: 0 -31cqw;
    }
    20%,
    100% {
      translate: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </article>
  )
}

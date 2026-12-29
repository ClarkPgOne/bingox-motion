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
    background: var(--ink);
    color: white;
    animation: palette var(--d) linear infinite;
  }
  b {
    inset: 0;
    text-align: center;
    font-size: 14cqw;
    letter-spacing: -0.6cqw;
    line-height: 42cqw;
    animation: change var(--d) linear infinite;
  }
  i {
    left: 29cqw;
    bottom: 6cqw;
    height: 0.8cqw;
    width: 14cqw;
    background: #fff;
    animation: grow var(--d) linear infinite;
  }
  @keyframes palette {
    50% {
      background: #dd3471;
    }
    to {
      background: #ed8820;
    }
  }
  @keyframes change {
    to {
      translate: 0 -84cqw;
    }
  }
  @keyframes grow {
    50% {
      scale: 2 1;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>
        Ocean
        <br />
        Berry
        <br />
        Citrus
      </b>
      <i />
    </article>
  )
}

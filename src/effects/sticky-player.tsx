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
  section {
    position: absolute;
    inset: 0 5cqw -65cqw;
    background: repeating-linear-gradient(transparent 0 5cqw, #e6eaf4 5cqw 7cqw);
    animation: text var(--d) linear infinite;
  }
  b {
    display: grid;
    place-items: center;
    inset: 0;
    background: linear-gradient(140deg, #fe9f70, var(--ink) 50%, #76174d);
    color: white;
    font-size: 11cqw;
    transform-origin: bottom right;
    animation: pip var(--d) linear infinite;
  }
  @keyframes text {
    from {
      translate: 0 32cqw;
    }
    to {
      translate: 0 -43cqw;
    }
  }
  @keyframes pip {
    0%,
    8% {
      transform: none;
    }
    66%,
    100% {
      transform: translate(-3cqw, -3cqw) scale(0.41);
      border-radius: 4cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section />
      <b>▶</b>
    </article>
  )
}

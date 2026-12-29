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
  i {
    inset: 0 0 15%;
    animation: shrink var(--d) linear infinite;
  }
  b {
    color: white;
    top: 6cqw;
    left: 7cqw;
    font-size: 7cqw;
    animation: out var(--d) linear infinite;
  }
  em {
    top: 19cqw;
    left: 6cqw;
    height: 10cqw;
    background: white;
    color: #677589;
    border-radius: 5cqw;
    width: 60cqw;
    line-height: 10cqw;
    font-size: 4cqw;
    text-indent: 3cqw;
    animation: stick var(--d) linear infinite;
  }
  section {
    position: absolute;
    inset: 39cqw 6cqw -40cqw;
    background: repeating-linear-gradient(#e5ebfb 0 4cqw, transparent 4cqw 7cqw);
    animation: list var(--d) linear infinite;
  }
  @keyframes shrink {
    to {
      bottom: 63%;
    }
  }
  @keyframes out {
    49%,
    100% {
      translate: 0 -20cqw;
    }
  }
  @keyframes stick {
    to {
      translate: 0 -16cqw;
      width: 46cqw;
    }
  }
  @keyframes list {
    to {
      translate: 0 -20cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i />
      <b>Discover</b>
      <em>⌕　Search</em>
      <section />
    </article>
  )
}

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
    perspective: 50cqw;
    background: var(--ink);
    padding: 3cqw 6cqw;
  }
  b {
    position: relative;
    display: block;
    line-height: 11.7cqw;
    font-size: 13cqw;
    color: #fff0d9;
    letter-spacing: -0.8cqw;
    transform-origin: bottom;
    animation: unroll var(--d) linear infinite;
    animation-fill-mode: backwards;
  }
  b + b {
    animation-delay: calc(var(--d) * 0.2);
    color: #fff48d;
  }
  b:last-child {
    animation-delay: calc(var(--d) * 0.4);
    color: white;
  }
  @keyframes unroll {
    from {
      transform: rotateX(74deg) skewX(-15deg);
      opacity: 0.34;
    }
    45%,
    100% {
      transform: none;
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>Create</b>
      <b>your</b>
      <b>world.</b>
    </article>
  )
}

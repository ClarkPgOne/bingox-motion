export const css = /* css */ `
  .view {
    background: #faeee7;
    color: var(--ink);
  }
  article {
    position: relative;
    border-radius: 4cqw;
    background: white;
    width: 60cqw;
    height: 36cqw;
    box-shadow: 0 3cqw 8cqw #1324491c;
    color: #232942;
    overflow: hidden;
    padding: 5cqw;
    font-size: 4cqw;
  }
  b {
    display: block;
  }
  i {
    display: block;
    font-style: normal;
  }
  svg {
    display: block;
    width: 100%;
  }
  small {
    font-size: 3cqw;
    font-weight: 500;
    color: #7b8498;
  }
  article {
    width: 74cqw;
    display: flex;
    gap: 1.8cqw;
    padding: 0;
    height: 40cqw;
    background: none;
    box-shadow: none;
  }
  i {
    flex: 1;
    border-radius: 3cqw;
    background:
      radial-gradient(circle at 65% 23%, #ffed97 0 3cqw, transparent 3.2cqw),
      linear-gradient(28deg, #b54d58 26%, transparent 26.5%),
      linear-gradient(145deg, transparent 56%, #db5454 56.5%), linear-gradient(#ffe4b1, var(--ink));
    animation: wide var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.33333);
  }
  i:nth-child(2) {
    filter: hue-rotate(145deg);
  }
  i:last-child {
    filter: hue-rotate(255deg);
  }
  @keyframes wide {
    0%,
    100% {
      flex: 3.7;
    }
    33%,
    67% {
      flex: 1;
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

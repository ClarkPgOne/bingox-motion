export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3cqw;
    position: relative;
  }
  i {
    display: block;
    background: var(--ink);
    border-radius: 50%;
    width: 5cqw;
    aspect-ratio: 1;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.2);
  }
  div {
    gap: 0;
    margin-top: 13cqw;
  }
  i {
    width: 6cqw;
    transform-origin: 50% -14cqw;
    animation: none;
  }
  i:before {
    content: '';
    position: absolute;
    left: 50%;
    top: -14cqw;
    background: var(--ink);
    width: 0.4cqw;
    height: 14.3cqw;
    opacity: 0.5;
  }
  i {
    position: relative;
  }
  i:first-child,
  i:last-child {
    animation: move var(--d) var(--ease) infinite;
    --dir: 1;
  }
  i:last-child {
    --dir: -1;
    animation-delay: calc(var(--d) * -0.5);
  }
  @keyframes move {
    0%,
    51%,
    100% {
      transform: none;
    }
    25% {
      transform: rotate(calc(var(--dir) * 36deg));
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 5 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}

export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    display: grid;
    place-items: center;
    position: relative;
    width: 24cqw;
    height: 24cqw;
  }
  i,
  b {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  div {
    width: 34cqw;
    height: 16cqw;
    border: 1.3cqw solid;
    border-radius: 3.4cqw;
    padding: 1.6cqw;
    display: flex;
    gap: 1cqw;
  }
  div:after {
    content: '';
    position: absolute;
    width: 2cqw;
    height: 6cqw;
    right: -4cqw;
    background: var(--ink);
    border-radius: 0 2cqw 2cqw 0;
  }
  i {
    border-radius: 0.8cqw;
    height: 100%;
    flex: 1;
    animation: charge var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.11);
    opacity: 0.07;
  }
  @keyframes charge {
    0%,
    5%,
    82%,
    100% {
      opacity: 0.08;
    }
    12%,
    72% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 5 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}

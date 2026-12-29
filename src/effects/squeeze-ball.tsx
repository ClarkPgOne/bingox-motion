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
  i {
    width: 10cqw;
    height: 10cqw;
    border-radius: 50%;
    animation: ball var(--d) var(--ease) infinite;
  }
  b {
    height: 16cqw;
    width: 1.8cqw;
    background: #313650;
    border-radius: 2cqw;
    translate: -18cqw;
    animation: pad var(--d) var(--ease) infinite;
  }
  b + b {
    translate: 18cqw;
    animation-delay: calc(var(--d) * -0.5);
  }
  @keyframes ball {
    0%,
    100% {
      translate: -14cqw;
      scale: 0.75 1.24;
    }
    25%,
    75% {
      scale: 1.27 0.83;
    }
    50% {
      translate: 14cqw;
      scale: 0.75 1.24;
    }
  }
  @keyframes pad {
    0%,
    100% {
      transform: translateX(-2cqw) scaleY(1.1);
    }
    15%,
    85% {
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <div>
      <i />
      <b />
      <b />
    </div>
  )
}

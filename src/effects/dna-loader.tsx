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
    width: 46cqw;
    display: flex;
    justify-content: space-between;
  }
  b {
    background: none;
    display: grid;
    place-items: center;
  }
  i {
    width: 2.8cqw;
    height: 2.8cqw;
    border-radius: 50%;
    animation: spiral var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.082);
  }
  i + i {
    background: #ff678a;
    animation-delay: calc((var(--i) * -0.082 - 0.5) * var(--d));
  }
  @keyframes spiral {
    0%,
    100% {
      translate: 0 -7cqw;
    }
    25% {
      scale: 1.25;
    }
    50% {
      translate: 0 7cqw;
    }
    75% {
      scale: 0.6;
      opacity: 0.55;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 11 }, (_, i) => (
        <b style={'--i:' + i}>
          <i />
          <i />
        </b>
      ))}
    </div>
  )
}

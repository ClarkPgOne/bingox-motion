export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    height: 32cqw;
    width: 22cqw;
    position: relative;
    border-block: 1.4cqw solid #714c38;
    background: #ecdcb6;
    clip-path: polygon(
      0 0,
      100% 0,
      100% 12%,
      54% 50%,
      100% 88%,
      100% 100%,
      0 100%,
      0 88%,
      46% 50%,
      0 12%
    );
    animation: move var(--d) var(--ease) infinite;
  }
  i {
    display: block;
    background: var(--ink);
    height: 50%;
    transform-origin: bottom;
    animation: drain var(--d) var(--ease) infinite;
  }
  i + i {
    animation-name: fill;
  }
  @keyframes move {
    0%,
    72% {
      transform: none;
    }
    100% {
      transform: rotate(180deg);
    }
  }
  @keyframes drain {
    0% {
      transform: scaleY(1);
    }
    72%,
    100% {
      transform: scaleY(0);
    }
  }
  @keyframes fill {
    0% {
      transform: scaleY(0);
    }
    72%,
    100% {
      transform: scaleY(1);
    }
  }
`

export function Scene() {
  return (
    <div>
      <i />
      <i />
    </div>
  )
}

export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  section {
    background: linear-gradient(#f7bbbf, #ffe5a4 65%);
  }
  section:before {
    content: '';
    position: absolute;
    inset: 14% 37% auto;
    aspect-ratio: 1;
    background: #fffcce;
    border-radius: 50%;
    box-shadow: 0 0 6cqw #fff2af;
    animation: move var(--d) var(--ease) infinite;
  }
  section:after {
    content: '';
    position: absolute;
    inset: 65% 0 0;
    background:
      repeating-linear-gradient(transparent 0 1.5cqw, #fff4 1.6cqw 1.9cqw),
      linear-gradient(var(--ink), #e5778f);
  }
  @keyframes move {
    0%,
    100% {
      transform: translateY(24cqw);
    }
    53% {
      transform: translateY(0);
    }
  }
`

export function Scene() {
  return <section />
}

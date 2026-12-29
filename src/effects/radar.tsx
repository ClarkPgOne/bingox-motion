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
    background: repeating-radial-gradient(circle at center, #09272f 0 5.5cqw, #266169 5.6cqw 5.8cqw);
  }
  section:after {
    content: '';
    position: absolute;
    left: 0;
    width: 100cqw;
    aspect-ratio: 1;
    top: calc(50% - 50cqw);
    background: conic-gradient(transparent 74%, var(--ink));
    opacity: 0.75;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    to {
      transform: rotate(1turn);
    }
  }
`

export function Scene() {
  return <section />
}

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
    background-image:
      linear-gradient(#ffffff8c, transparent),
      linear-gradient(90deg, var(--ink) 1px, transparent 1px),
      linear-gradient(var(--ink) 1px, transparent 1px);
    background-size:
      100% 100%,
      9cqw 9cqw,
      9cqw 9cqw;
    mask-image: radial-gradient(ellipse, #000b, #0001);
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    to {
      background-position:
        0 0,
        9cqw 9cqw,
        9cqw 9cqw;
    }
  }
`

export function Scene() {
  return <section />
}

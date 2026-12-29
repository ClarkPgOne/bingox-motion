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
    background: repeating-linear-gradient(45deg, var(--ink) 0 5.3cqw, #ffe6ca 5.3cqw 10.6cqw);
    background-size: 15cqw 15cqw;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    to {
      background-position: 15cqw 0;
    }
  }
`

export function Scene() {
  return <section />
}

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
    background: #f6daff;
  }
  i {
    width: 70cqw;
    aspect-ratio: 1;
    position: absolute;
    left: 12%;
    top: -15%;
    background: var(--ink);
    border-radius: 43%;
    filter: blur(10cqw);
    transform-origin: 50% 68%;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.25);
    mix-blend-mode: screen;
  }
  i:first-child {
    mix-blend-mode: normal;
  }
  i:nth-child(2) {
    background: #ff76ba;
  }
  i:nth-child(3) {
    background: #81ffff;
  }
  i:nth-child(4) {
    background: #ffbe82;
  }
  @keyframes move {
    to {
      transform: rotate(1turn);
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </section>
  )
}

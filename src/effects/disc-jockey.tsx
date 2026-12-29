export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    display: grid;
    place-items: center;
    width: 40cqw;
    height: 33cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  i {
    width: calc(28cqw - var(--i) * 8cqw);
    aspect-ratio: 1;
    border-radius: 50%;
    border: 2.4cqw solid var(--ink);
    border-right-color: transparent;
    border-bottom-color: transparent;
    animation: disk var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.2);
  }
  i:nth-child(2) {
    border-left-color: #ff943a;
    border-top-color: #ff943a;
  }
  @keyframes disk {
    0% {
      rotate: 0deg;
    }
    50% {
      rotate: 310deg;
      scale: 0.85;
    }
    100% {
      rotate: 720deg;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}

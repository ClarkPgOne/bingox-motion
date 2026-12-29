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
    display: flex;
    transform: skewY(14deg);
    width: auto;
    gap: 0.9cqw;
  }
  i {
    width: 6cqw;
    height: 10cqw;
    position: relative;
    animation: lift var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.15);
  }
  i:before,
  i:after {
    content: '';
    position: absolute;
    background: color-mix(in srgb, var(--ink) 55%, white);
    inset: -3.5cqw 0 100%;
    transform: skewX(-52deg);
    transform-origin: bottom;
  }
  i:after {
    inset: 0 -4.5cqw 0 100%;
    background: color-mix(in srgb, var(--ink) 70%, #070630);
    transform: skewY(-38deg);
    transform-origin: left;
  }
  @keyframes lift {
    50% {
      translate: 0 -6cqw;
      height: 22cqw;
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

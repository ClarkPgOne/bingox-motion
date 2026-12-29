export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    width: 30cqw;
    height: 30cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  b,
  i {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  div {
    width: 38cqw;
    height: 9cqw;
    border: 0.9cqw solid var(--ink);
    border-radius: 10cqw;
    margin-top: 9cqw;
  }
  b {
    width: 5cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: repeating-conic-gradient(var(--ink) 0 25deg, transparent 25deg 60deg);
    border: 0.6cqw solid var(--ink);
    position: absolute;
    left: 1.2cqw;
    animation: roll var(--d) linear infinite;
  }
  b + b {
    left: auto;
    right: 1.2cqw;
  }
  i {
    width: 9cqw;
    height: 9cqw;
    translate: 0 -10cqw;
    border-radius: 1cqw;
    background: linear-gradient(90deg, #ed9f41 36%, #ffe29b 36% 64%, #ed9f41 64%);
    animation: move var(--d) linear infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.33333);
  }
  @keyframes move {
    0% {
      transform: translateX(-21cqw) scale(0);
    }
    14%,
    85% {
      scale: 1;
    }
    100% {
      transform: translateX(21cqw) scale(0);
    }
    50% {
      transform: translateX(0) scale(1.45);
    }
  }
  @keyframes roll {
    to {
      rotate: 720deg;
    }
  }
`

export function Scene() {
  return (
    <div>
      <b />
      <b />
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}

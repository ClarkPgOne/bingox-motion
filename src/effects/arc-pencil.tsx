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
  svg {
    width: 100%;
    stroke-dasharray: 142 72;
    animation: run var(--d) linear infinite;
  }
  b {
    width: 4cqw;
    height: 14cqw;
    position: absolute;
    bottom: 10%;
    left: 81%;
    border-radius: 1cqw;
    rotate: 31deg;
    background: linear-gradient(
      #f77d6e 17%,
      #364655 17% 26%,
      #ffc931 26% 76%,
      #f6bc75 76% 90%,
      var(--ink) 90%
    );
    clip-path: polygon(0 0, 100% 0, 100% 76%, 50% 100%, 0 76%);
    transform-origin: -9cqw 82%;
    animation: run var(--d) linear infinite;
  }
  @keyframes run {
    to {
      transform: rotate(360deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="4" />
      </svg>
      <b />
    </div>
  )
}

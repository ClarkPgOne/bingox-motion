export const css = /* css */ `
  .view {
    background: #fff0e5;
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
  i {
    width: 14cqw;
    height: 14cqw;
    position: absolute;
    right: 50%;
    bottom: 50%;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 45% 60%);
    background: linear-gradient(40deg, #ffc952 50%, var(--ink) 50%);
    transform-origin: bottom right;
    rotate: calc(var(--i) * 90deg);
    animation: spin var(--d) var(--ease) infinite;
  }
  b {
    width: 3cqw;
    height: 3cqw;
    background: white;
    border-radius: 50%;
    z-index: 2;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <b />
    </div>
  )
}

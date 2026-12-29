export const css = /* css */ `
  .view {
    background: #105841;
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  h2 {
    display: grid;
    font-size: 20cqw;
  }
  b {
    grid-area: 1/1;
    animation: bind var(--d) var(--ease) infinite;
  }
  b:nth-child(1) {
    clip-path: polygon(50% 50%, 0% 0%, 50% 0%);
    --tx: -16.666666666666668cqw;
    --ty: -16.666666666666668cqw;
  }
  b:nth-child(2) {
    clip-path: polygon(50% 50%, 50% 0%, 100% 0%);
    --tx: 0cqw;
    --ty: -16.666666666666668cqw;
  }
  b:nth-child(3) {
    clip-path: polygon(50% 50%, 100% 0%, 100% 50%);
    --tx: 16.666666666666668cqw;
    --ty: -16.666666666666668cqw;
  }
  b:nth-child(4) {
    clip-path: polygon(50% 50%, 100% 50%, 100% 100%);
    --tx: 16.666666666666668cqw;
    --ty: 0cqw;
  }
  b:nth-child(5) {
    clip-path: polygon(50% 50%, 100% 100%, 50% 100%);
    --tx: 16.666666666666668cqw;
    --ty: 16.666666666666668cqw;
  }
  b:nth-child(6) {
    clip-path: polygon(50% 50%, 50% 100%, 0% 100%);
    --tx: 0cqw;
    --ty: 16.666666666666668cqw;
  }
  b:nth-child(7) {
    clip-path: polygon(50% 50%, 0% 100%, 0% 50%);
    --tx: -16.666666666666668cqw;
    --ty: 16.666666666666668cqw;
  }
  b:nth-child(8) {
    clip-path: polygon(50% 50%, 0% 50%, 0% 0%);
    --tx: -16.666666666666668cqw;
    --ty: 0cqw;
  }
  @keyframes bind {
    0%,
    100% {
      transform: translate(var(--tx), var(--ty)) rotate(calc(var(--i) * 7deg - 24deg));
      opacity: 0.33;
    }
    34%,
    77% {
      transform: none;
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from({ length: 8 }, (_, i) => (
        <b style={'--i:' + i}>FORM</b>
      ))}
    </h2>
  )
}

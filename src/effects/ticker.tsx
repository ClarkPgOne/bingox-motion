export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    width: 100%;
    overflow: hidden;
    display: flex;
    transform: rotate(-7deg) scale(1.1);
    background: var(--ink);
    color: white;
  }
  b {
    font-size: 9cqw;
    flex: none;
    white-space: nowrap;
    padding: 3cqw 2cqw;
    animation: run var(--d) var(--ease) infinite;
  }
  @keyframes run {
    to {
      transform: translateX(-100%);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 3 }, (_, i) => (
        <b>CREATE ✳ EXPLORE ✳</b>
      ))}
    </div>
  )
}

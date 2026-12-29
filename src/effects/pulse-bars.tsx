export const css = /* css */ `
  .view {
    background: linear-gradient(140deg, #ebfcfb, #e2faf3);
  }
  .bars {
    display: flex;
    align-items: center;
    gap: 1.5cqw;
  }
  i {
    height: calc((31 - var(--edge) * 4) * 1cqw);
    width: 3.3cqw;
    border-radius: 4cqw;
    background: linear-gradient(0deg, var(--ink), #41dfbe);
    animation: level var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * -0.132 * var(--i));
  }
  @keyframes level {
    0%,
    100% {
      transform: scaleY(0.3);
    }
    38% {
      transform: scaleY(0.95);
    }
    66% {
      transform: scaleY(0.58);
    }
    80% {
      transform: scaleY(0.76);
    }
  }
`

export function Scene() {
  return (
    <div class="bars">
      {Array.from({ length: 11 }, (_, i) => (
        <i style={`--i:${i};--edge:${Math.abs(i - 5)}`} />
      ))}
    </div>
  )
}

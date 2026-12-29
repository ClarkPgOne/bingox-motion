export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  .pill {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
    min-width: 38cqw;
    height: 14cqw;
    padding: 0 6cqw;
    border-radius: 4cqw;
    font-size: 4.7cqw;
    font-weight: 550;
    background: var(--ink);
    color: #fff;
    isolation: isolate;
    box-shadow: 0 1.4cqw 3.2cqw color-mix(in srgb, var(--ink) 22%, transparent);
  }
  .pill {
    animation: go var(--d) var(--ease) infinite;
  }
  @keyframes go {
    0%,
    38%,
    100% {
      transform: translateX(0);
    }
    6%,
    17% {
      transform: translateX(-2.2cqw);
    }
    11%,
    22% {
      transform: translateX(2.2cqw);
    }
    28% {
      transform: translateX(-1cqw);
    }
    33% {
      transform: translateX(0.6cqw);
    }
  }
`

export function Scene() {
  return <div class="pill">Retry</div>
}

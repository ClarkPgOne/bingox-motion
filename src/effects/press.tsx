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
    30%,
    74%,
    100% {
      transform: translateY(-1cqw);
      box-shadow: 0 1.5cqw #3b2b96;
    }
    48%,
    57% {
      transform: translateY(0.5cqw) scale(0.98);
      box-shadow: 0 0.15cqw #3b2b96;
    }
  }
`

export function Scene() {
  return <div class="pill">Press me</div>
}

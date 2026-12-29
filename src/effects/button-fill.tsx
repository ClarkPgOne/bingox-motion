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
    overflow: hidden;
    color: var(--ink);
    background: #fff;
    border: 0.5cqw solid var(--ink);
    animation: go var(--d) var(--ease) infinite;
  }
  .pill:before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--ink);
    animation: cover var(--d) var(--ease) infinite;
  }
  @keyframes cover {
    0%,
    100% {
      transform: translateX(-102%);
    }
    46%,
    66% {
      transform: translateX(0);
    }
  }
  @keyframes go {
    0%,
    20%,
    94%,
    100% {
      color: var(--ink);
    }
    33%,
    77% {
      color: white;
    }
  }
`

export function Scene() {
  return <div class="pill">Discover</div>
}

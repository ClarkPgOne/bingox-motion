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
    border-radius: 10cqw;
  }
  .pill:before {
    content: '';
    position: absolute;
    inset: -30% 0;
    background: linear-gradient(105deg, transparent 30%, #fff9, transparent 63%);
    animation: go var(--d) var(--ease) infinite;
  }
  @keyframes go {
    0%,
    14% {
      transform: translateX(-100%);
    }
    66%,
    100% {
      transform: translateX(100%);
    }
  }
`

export function Scene() {
  return <div class="pill">Explore</div>
}

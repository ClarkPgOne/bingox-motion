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
    min-width: 31cqw;
    border-radius: 10cqw;
    animation: go var(--d) var(--ease) infinite;
  }
  i {
    position: absolute;
    left: 1.5cqw;
    width: 11cqw;
    height: 11cqw;
    border-radius: 10cqw;
    background: white;
    box-shadow: 0 1cqw 2cqw #34424820;
    animation: slide var(--d) var(--ease) infinite;
  }
  @keyframes go {
    0%,
    15%,
    90%,
    100% {
      background: #b8c1ca;
    }
    44%,
    68% {
      background: var(--ink);
    }
  }
  @keyframes slide {
    0%,
    15%,
    90%,
    100% {
      transform: translateX(0);
    }
    31%,
    80% {
      transform: translateX(8.5cqw) scaleX(1.42);
    }
    45%,
    68% {
      transform: translateX(17cqw);
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      <i />
    </div>
  )
}

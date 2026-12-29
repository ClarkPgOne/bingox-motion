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
    min-width: 43cqw;
  }
  b {
    position: absolute;
    font-weight: 550;
    animation: go var(--d) var(--ease) infinite;
  }
  b + b {
    animation-name: second;
  }
  @keyframes go {
    0%,
    100% {
      transform: translateY(0);
    }
    38%,
    68% {
      transform: translateY(-14cqw);
    }
  }
  @keyframes second {
    0%,
    100% {
      transform: translateY(14cqw);
    }
    38%,
    68% {
      transform: translateY(0);
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      <b>Get it</b>
      <b>↓ Download</b>
    </div>
  )
}

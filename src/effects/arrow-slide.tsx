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
  b {
    overflow: hidden;
    display: block;
    font-size: 6cqw;
    line-height: 1;
  }
  b {
    color: transparent;
    text-shadow: 0 0 white;
    animation: go var(--d) var(--ease) infinite;
  }
  @keyframes go {
    0%,
    25% {
      text-shadow:
        0 0 white,
        -9cqw 0 white;
    }
    70%,
    100% {
      text-shadow:
        9cqw 0 white,
        0 0 white;
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      Next <b>→</b>
    </div>
  )
}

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
    background: #dfddff;
    color: #453492;
  }
  .pill:before,
  .pill:after {
    content: '';
    position: absolute;
    z-index: -1;
  }
  .pill:before {
    height: 54cqw;
    aspect-ratio: 1;
    background: conic-gradient(transparent 50%, var(--ink), transparent 76%);
    animation: go var(--d) var(--ease) infinite;
  }
  .pill:after {
    inset: 0.7cqw;
    background: white;
    border-radius: 3.4cqw;
  }
  @keyframes go {
    to {
      transform: rotate(1turn);
    }
  }
`

export function Scene() {
  return <div class="pill">Generate</div>
}

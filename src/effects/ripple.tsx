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
    border-radius: 20cqw;
  }
  .pill:after {
    content: '';
    position: absolute;
    background: #fff9;
    width: 46cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    animation: go var(--d) var(--ease) infinite;
  }
  @keyframes go {
    0%,
    10% {
      transform: scale(0);
    }
    74%,
    100% {
      transform: scale(1.18);
      opacity: 0;
    }
  }
`

export function Scene() {
  return <div class="pill">Ripple</div>
}

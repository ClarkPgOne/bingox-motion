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
  }
  i {
    background: white;
    width: 5.6cqw;
    aspect-ratio: 1;
    clip-path: polygon(0 46%, 100% 0, 56% 100%, 41% 62%, 74% 25%, 32% 54%);
    animation: go var(--d) var(--ease) infinite;
  }
  @keyframes go {
    25% {
      transform: translate(-1cqw, 1cqw);
    }
    48% {
      transform: translate(13cqw, -14cqw);
      opacity: 1;
    }
    49% {
      opacity: 0;
    }
    50% {
      transform: translate(-13cqw, 14cqw);
      opacity: 0;
    }
    76% {
      transform: translate(0);
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      Send <i />
    </div>
  )
}

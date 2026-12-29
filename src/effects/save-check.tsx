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
    width: 38cqw;
    min-width: 0;
    animation: go var(--d) var(--ease) infinite;
  }
  span {
    animation: fade var(--d) var(--ease) infinite;
  }
  b {
    position: absolute;
    width: 6cqw;
    height: 3cqw;
    border: solid white;
    border-width: 0 0 0.8cqw 0.8cqw;
    animation: tick var(--d) var(--ease) infinite;
  }
  @keyframes go {
    36%,
    75% {
      width: 14cqw;
      border-radius: 8cqw;
    }
  }
  @keyframes fade {
    20%,
    80% {
      opacity: 0;
    }
    0%,
    100% {
      opacity: 1;
    }
  }
  @keyframes tick {
    0%,
    27%,
    80%,
    100% {
      transform: rotate(-45deg) scale(0);
    }
    44%,
    66% {
      transform: rotate(-45deg) scale(1);
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      <span>Save</span>
      <b />
    </div>
  )
}

export const css = /* css */ `
  .view {
    background: #fff4d7;
    color: var(--ink);
  }
  div {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.3cqw;
    min-width: 43cqw;
    height: 15cqw;
    padding: 0 5cqw;
    background: var(--ink);
    color: white;
    font-weight: 600;
    font-size: 4.7cqw;
    letter-spacing: -0.12cqw;
    border-radius: 4cqw;
    box-shadow: 0 2cqw 6cqw color-mix(in srgb, var(--ink) 23%, transparent);
    isolation: isolate;
    white-space: nowrap;
  }
  svg {
    width: 6cqw;
    flex: none;
  }
  b,
  i,
  em {
    position: absolute;
    display: grid;
    place-items: center;
    font-style: normal;
  }
  div {
    min-width: 20cqw;
    height: 20cqw;
    background: white;
    color: var(--ink);
    border-radius: 50%;
  }
  svg {
    width: 11cqw;
    animation: star var(--d) var(--ease) infinite;
  }
  i {
    width: 1.15cqw;
    height: 3cqw;
    border-radius: 2cqw;
    background: var(--ink);
    rotate: calc(var(--i) * 30deg);
    animation: burst var(--d) var(--ease) infinite;
  }
  @keyframes star {
    0%,
    15%,
    98%,
    100% {
      fill: transparent;
    }
    25% {
      scale: 0.72;
    }
    39% {
      scale: 1.22;
      rotate: 22deg;
    }
    45%,
    83% {
      scale: 1;
      fill: var(--ink);
    }
  }
  @keyframes burst {
    0%,
    27% {
      transform: translateY(-5cqw) scale(0);
    }
    40% {
      transform: translateY(-13cqw);
    }
    64%,
    100% {
      transform: translateY(-19cqw) scale(0);
    }
  }
`

export function Scene() {
  return (
    <div>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" />
      </svg>
      {Array.from({ length: 12 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}

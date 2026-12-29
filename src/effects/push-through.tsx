export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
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
    overflow: hidden;
    border-radius: 14cqw;
  }
  span {
    animation: swap var(--d) var(--ease) infinite;
  }
  svg {
    animation: dash var(--d) var(--ease) infinite;
  }
  @keyframes dash {
    0%,
    15% {
      transform: none;
    }
    26% {
      transform: translateX(-3cqw) scaleX(1.4);
    }
    42% {
      transform: translateX(18cqw);
    }
    43% {
      transform: translateX(-42cqw);
    }
    70%,
    100% {
      transform: none;
    }
  }
  @keyframes swap {
    0%,
    26% {
      transform: none;
    }
    42% {
      transform: translateX(7cqw);
    }
    62%,
    100% {
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <div>
      <span>Next</span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M4 12h16M13 5l7 7-7 7" />
      </svg>
    </div>
  )
}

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
    min-width: 15cqw;
    height: 15cqw;
    border-radius: 50%;
    margin-top: 15cqw;
  }
  div > svg {
    animation: cross var(--d) var(--ease) infinite;
    width: 8cqw;
  }
  b {
    z-index: -1;
    border-radius: 50%;
    color: var(--ink);
    background: white;
    box-shadow: 0 1cqw 4cqw #3e276721;
    width: 12cqw;
    height: 12cqw;
    animation: unfurl var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.045);
    --turn: calc((var(--i) - 1) * 57deg);
  }
  @keyframes cross {
    30%,
    68% {
      rotate: 135deg;
    }
  }
  @keyframes unfurl {
    0%,
    11%,
    79%,
    100% {
      transform: scale(0);
    }
    32%,
    62% {
      transform: rotate(var(--turn)) translateY(-21cqw) rotate(calc(-1 * var(--turn)));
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
        <path d="M12 4v16M4 12h16" />
      </svg>
      <b style="--i:0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M6 3h12v18l-6-4-6 4Z" />
        </svg>
      </b>
      <b style="--i:1">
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
      </b>
      <b style="--i:2">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M17 10a7 7 0 1 0 -14 0 7 7 0 1 0 14 0M15 15l6 6" />
        </svg>
      </b>
    </div>
  )
}

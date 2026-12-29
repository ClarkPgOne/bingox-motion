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
    border: 0.5cqw solid var(--ink);
    overflow: hidden;
    border-radius: 20cqw;
    animation: outline var(--d) var(--ease) infinite;
  }
  b,
  i {
    display: flex;
    gap: 1cqw;
    animation: swap var(--d) var(--ease) infinite;
  }
  b {
    color: var(--ink);
    animation-name: confirm;
  }
  @keyframes outline {
    33%,
    76% {
      background: white;
    }
  }
  @keyframes swap {
    0%,
    18%,
    96%,
    100% {
      translate: 0;
      opacity: 1;
    }
    32%,
    80% {
      translate: 0 -13cqw;
      opacity: 0;
    }
  }
  @keyframes confirm {
    0%,
    20%,
    92%,
    100% {
      translate: 0 12cqw;
      opacity: 0;
    }
    35%,
    76% {
      translate: 0;
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <div>
      <i>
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
        Follow
      </i>
      <b>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M4 12l5 5L20 6" />
        </svg>
        Following
      </b>
    </div>
  )
}

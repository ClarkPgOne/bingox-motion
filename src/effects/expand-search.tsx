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
    min-width: 0;
    width: 15cqw;
    justify-content: start;
    padding: 0 4cqw;
    border-radius: 23cqw;
    overflow: hidden;
    background: white;
    color: var(--ink);
    animation: open var(--d) var(--ease) infinite;
  }
  span {
    font-weight: 500;
    color: #8b97ad;
    animation: label var(--d) var(--ease) infinite;
  }
  i {
    height: 5cqw;
    width: 0.42cqw;
    background: var(--ink);
    left: 12cqw;
    animation: blink var(--d) linear infinite;
  }
  @keyframes open {
    30%,
    78% {
      width: 63cqw;
      box-shadow:
        0 0 0 0.55cqw var(--ink),
        0 1cqw 3cqw #1744b01c;
    }
  }
  @keyframes label {
    0%,
    18%,
    90%,
    100% {
      opacity: 0;
    }
    33%,
    76% {
      opacity: 1;
    }
  }
  @keyframes blink {
    0%,
    30%,
    44%,
    63%,
    79%,
    100% {
      opacity: 0;
    }
    36%,
    51%,
    71% {
      opacity: 1;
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
        <path d="M17 10a7 7 0 1 0 -14 0 7 7 0 1 0 14 0M15 15l6 6" />
      </svg>
      <span>Search</span>
      <i />
    </div>
  )
}

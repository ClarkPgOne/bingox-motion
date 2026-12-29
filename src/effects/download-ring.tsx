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
    width: 48cqw;
    border-radius: 20cqw;
    animation: shrink var(--d) var(--ease) infinite;
  }
  span {
    display: flex;
    align-items: center;
    gap: 2cqw;
    animation: hide var(--d) var(--ease) infinite;
  }
  i {
    width: 12cqw;
    height: 12cqw;
    border: 0.8cqw solid #ffffff45;
    border-top-color: white;
    border-radius: 100%;
    animation: spin var(--d) linear infinite;
  }
  b {
    animation: done var(--d) var(--ease) infinite;
  }
  b svg {
    width: 9cqw;
  }
  @keyframes shrink {
    25%,
    76% {
      width: 15cqw;
    }
    64%,
    71% {
      background: #12b98a;
    }
  }
  @keyframes hide {
    12%,
    86% {
      opacity: 1;
    }
    20%,
    80% {
      opacity: 0;
    }
  }
  @keyframes spin {
    0%,
    21% {
      opacity: 0;
    }
    24%,
    52% {
      opacity: 1;
    }
    59%,
    100% {
      opacity: 0;
      transform: rotate(1440deg);
    }
  }
  @keyframes done {
    0%,
    53%,
    80%,
    100% {
      scale: 0;
    }
    62% {
      scale: 1.23;
    }
    70% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <div>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M12 3v13m-6-6 6 6 6-6M3 15v5h18v-5" />
        </svg>
        Download
      </span>
      <i />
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
      </b>
    </div>
  )
}

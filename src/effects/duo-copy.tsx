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
    padding-left: 15cqw;
  }
  i,
  b {
    width: 5.5cqw;
    height: 6.6cqw;
    border: 0.55cqw solid;
    border-radius: 1.2cqw;
    left: 7cqw;
    background: var(--ink);
  }
  i {
    animation: back var(--d) var(--ease) infinite;
  }
  b {
    animation: front var(--d) var(--ease) infinite;
  }
  b svg {
    width: 4.6cqw;
    stroke-dasharray: 22;
    animation: tick var(--d) var(--ease) infinite;
  }
  @keyframes back {
    30%,
    76% {
      translate: -1cqw -1cqw;
    }
  }
  @keyframes front {
    30%,
    76% {
      translate: 1cqw 1cqw;
    }
  }
  @keyframes tick {
    0%,
    28% {
      stroke-dashoffset: 22;
    }
    52%,
    76% {
      stroke-dashoffset: 0;
    }
    90%,
    100% {
      stroke-dashoffset: -22;
    }
  }
`

export function Scene() {
  return (
    <div>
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
      Copy
    </div>
  )
}

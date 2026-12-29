export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    width: 45cqw;
    height: 15cqw;
    border-radius: 5cqw;
    background: var(--ink);
    color: #fff;
    position: relative;
    display: grid;
    place-items: center;
    font-weight: 650;
    font-size: 4.7cqw;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 23%, transparent);
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
  }
  svg {
    width: 6cqw;
    display: block;
  }
  section {
    border-radius: 50%;
    width: 19cqw;
    height: 19cqw;
  }
  svg {
    width: 10cqw;
  }
  i {
    animation: spin var(--d) var(--ease) infinite;
  }
  b {
    animation: show var(--d) var(--ease) infinite;
  }
  @keyframes spin {
    0% {
      rotate: 0deg;
    }
    46% {
      rotate: 540deg;
      scale: 1;
    }
    57%,
    85% {
      rotate: 720deg;
      scale: 0;
    }
    100% {
      rotate: 720deg;
      scale: 1;
    }
  }
  @keyframes show {
    0%,
    55%,
    91%,
    100% {
      scale: 0;
    }
    62%,
    80% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M21 5v6h-6M3 19v-6h6M4 8a9 9 0 0 1 17 3M3 13a9 9 0 0 0 17 3" />
        </svg>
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
          <path d="M4 12l6 6L21 5" />
        </svg>
      </b>
    </section>
  )
}

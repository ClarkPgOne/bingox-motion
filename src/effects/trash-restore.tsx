export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
    color: white;
    background: var(--ink);
    border-radius: 5cqw;
    min-width: 42cqw;
    height: 15cqw;
    padding: 0 5cqw;
    font:
      650 4.5cqw Arial,
      sans-serif;
    position: relative;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 24%, transparent);
  }
  svg {
    display: block;
    width: 7cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  section {
    animation: lift var(--d) var(--ease) infinite;
  }
  svg {
    animation: turn var(--d) var(--ease) infinite;
    transform-origin: center;
  }
  @keyframes turn {
    0%,
    14% {
      rotate: 150deg;
      opacity: 0.5;
    }
    47%,
    75% {
      rotate: -15deg;
      opacity: 1;
    }
    94%,
    100% {
      rotate: 0deg;
      opacity: 0;
    }
  }
  @keyframes lift {
    35% {
      translate: 0 1.6cqw;
    }
    51% {
      translate: 0 -1cqw;
    }
    65% {
      translate: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M4 9l5-5M4 9l5 5M4 9h10a6 6 0 1 1 0 12" />
      </svg>
      Undo
    </section>
  )
}

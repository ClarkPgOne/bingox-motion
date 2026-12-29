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
  i {
    width: 5cqw;
    height: 4cqw;
    left: 11cqw;
    top: 3cqw;
    background: #ffce66;
    border-radius: 0.6cqw;
    animation: file var(--d) var(--ease) infinite;
  }
  svg {
    animation: lower var(--d) var(--ease) infinite;
  }
  @keyframes file {
    0%,
    10% {
      translate: 0 -8cqw;
      rotate: 23deg;
    }
    43% {
      scale: 1;
    }
    59%,
    100% {
      translate: 0 2cqw;
      scale: 0.9 0;
    }
  }
  @keyframes lower {
    25%,
    41% {
      translate: 0 2cqw;
    }
    54% {
      translate: 0 -0.4cqw;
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
        <path d="M4 9v12h16V9m-8 4h4M2 9h20V5H2Z" />
      </svg>
      Archive
      <i />
    </section>
  )
}

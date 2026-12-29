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
    width: 22cqw;
    height: 22cqw;
    min-width: 0;
    border-radius: 50%;
    background: #152231;
    color: var(--ink);
    animation: power var(--d) var(--ease) infinite;
  }
  svg {
    width: 11cqw;
    stroke-dasharray: 58;
    animation: draw var(--d) var(--ease) infinite;
  }
  @keyframes power {
    39%,
    72% {
      box-shadow:
        0 0 0 1cqw var(--ink),
        0 0 7cqw var(--ink),
        inset 0 0 4cqw var(--ink);
    }
  }
  @keyframes draw {
    0%,
    100% {
      stroke-dashoffset: 49;
      color: #919baf;
    }
    37%,
    72% {
      stroke-dashoffset: 0;
      filter: drop-shadow(0 0 3px var(--ink));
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
        <path d="M12 2v9M6.6 5.5a8.8 8.8 0 1 0 10.8 0" />
      </svg>
    </section>
  )
}

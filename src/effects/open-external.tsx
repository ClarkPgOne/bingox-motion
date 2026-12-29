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
  svg {
    animation: jump var(--d) var(--ease) infinite;
  }
  section {
    animation: expand var(--d) var(--ease) infinite;
  }
  @keyframes jump {
    0%,
    35%,
    80%,
    100% {
      translate: 0;
      opacity: 1;
    }
    48% {
      translate: 7cqw -8cqw;
      opacity: 0;
    }
    49%,
    52% {
      translate: -7cqw 7cqw;
      opacity: 0;
    }
  }
  @keyframes expand {
    33%,
    73% {
      border-radius: 8cqw;
      scale: 1.12 1;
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
        <path d="M8 4H3v17h17v-5M10 14L21 3M12 3h9v9" />
      </svg>
      Visits
    </section>
  )
}

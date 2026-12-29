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
  i {
    display: block;
    position: absolute;
  }
  section {
    gap: 3cqw;
    animation: feed var(--d) var(--ease) infinite;
  }
  i {
    background: white;
    width: 5cqw;
    height: 5.5cqw;
    top: 8.5cqw;
    left: calc(50% - 8.5cqw);
    transform-origin: top;
    animation: print var(--d) var(--ease) infinite;
  }
  i:after {
    content: '';
    position: absolute;
    inset: 0.7cqw 0.6cqw;
    background: repeating-linear-gradient(var(--ink) 0 0.43cqw, transparent 0.43cqw 1.1cqw);
  }
  section:after {
    content: '';
    position: absolute;
    inset: auto 4cqw 0.2cqw;
    height: 0.7cqw;
    transform-origin: left;
    border-radius: 1cqw;
    background: #a5f1ff;
    animation: progress var(--d) linear infinite;
  }
  @keyframes progress {
    0%,
    8% {
      scale: 0 1;
    }
    74% {
      scale: 1;
      opacity: 1;
    }
    92%,
    100% {
      scale: 1;
      opacity: 0;
    }
  }
  @keyframes feed {
    25%,
    50% {
      translate: 0 -1cqw;
    }
    35%,
    64% {
      translate: 0 0.3cqw;
    }
  }
  @keyframes print {
    0%,
    12%,
    100% {
      scale: 1 0;
      translate: 0;
    }
    45%,
    68% {
      scale: 1;
      translate: 0;
    }
    88% {
      scale: 1;
      translate: 0 8cqw;
      opacity: 0;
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
        <path d="M5 16H2V7h20v9h-3M6 7V2h12v5M17 11h1" />
      </svg>
      <i />
      Print
    </section>
  )
}

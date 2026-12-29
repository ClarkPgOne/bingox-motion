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
    position: relative;
    width: 3cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: white;
    animation: pin var(--d) var(--ease) infinite backwards;
    animation-delay: calc(var(--i) * var(--d) * 0.087);
  }
  svg {
    position: absolute;
    animation: yes var(--d) var(--ease) infinite;
  }
  @keyframes pin {
    0%,
    100% {
      opacity: 0.25;
      scale: 0.77;
    }
    12%,
    46% {
      opacity: 1;
      scale: 1.15;
    }
    56%,
    89% {
      opacity: 0;
      scale: 0;
    }
  }
  @keyframes yes {
    0%,
    69%,
    100% {
      scale: 0;
    }
    79%,
    89% {
      scale: 1.3;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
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
    </section>
  )
}

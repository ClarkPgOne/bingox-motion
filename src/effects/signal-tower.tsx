export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    display: grid;
    place-items: center;
    width: 40cqw;
    height: 33cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  svg {
    width: 25cqw;
  }
  i {
    width: calc(12cqw + var(--i) * 7cqw);
    aspect-ratio: 1;
    border: 1cqw solid var(--ink);
    border-block-color: transparent;
    border-radius: 50%;
    top: calc(7.5cqw - var(--i) * 3.5cqw);
    animation: beam var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * 0.16);
  }
  @keyframes beam {
    0%,
    70%,
    100% {
      opacity: 0.1;
      scale: 0.73;
    }
    35% {
      opacity: 1;
      scale: 1.02;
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
        <path d="M12 10v11M8 21h8M10 9a2 2 0 1 0 4 0a2 2 0 1 0-4 0" />
      </svg>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}

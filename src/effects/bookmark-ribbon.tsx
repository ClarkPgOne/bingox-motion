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
    color: #382738;
    background: white;
    border-radius: 2cqw;
  }
  svg {
    stroke: var(--ink);
    fill: transparent;
    transform-origin: top;
    animation: flag var(--d) var(--ease) infinite;
  }
  @keyframes flag {
    16%,
    90% {
      scale: 1;
      fill: transparent;
    }
    28% {
      scale: 0.9 1.48;
      fill: var(--ink);
    }
    38% {
      scale: 1 0.83;
    }
    48%,
    76% {
      scale: 1;
      fill: var(--ink);
    }
  }
`

export function Scene() {
  return (
    <div>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M6 3h12v18l-6-4-6 4Z" />
      </svg>
      Save
    </div>
  )
}

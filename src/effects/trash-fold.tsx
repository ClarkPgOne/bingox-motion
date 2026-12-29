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
    overflow: hidden;
    animation: red var(--d) var(--ease) infinite;
  }
  b {
    left: 5.7cqw;
    top: 6.3cqw;
    width: 5cqw;
    display: flex;
  }
  i {
    position: relative;
    height: 4cqw;
    width: 0.72cqw;
    background: white;
    margin: 0.1cqw;
    animation: drop var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.03);
  }
  svg {
    animation: tip var(--d) var(--ease) infinite;
  }
  @keyframes drop {
    0%,
    31% {
      opacity: 0;
    }
    34% {
      opacity: 1;
      transform: translateY(-3cqw);
    }
    62%,
    100% {
      transform: translateY(10cqw) rotate(24deg);
      opacity: 0;
    }
  }
  @keyframes tip {
    20% {
      rotate: -16deg;
    }
    34%,
    67% {
      scale: 0;
    }
    80% {
      scale: 1;
    }
  }
  @keyframes red {
    40%,
    70% {
      background: #882940;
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
        <path d="M3 6h18M8 6V3h8v3M5 6l2 15h10l2-15M10 10v7M14 10v7" />
      </svg>
      Delete
      <b>
        {Array.from({ length: 5 }, (_, i) => (
          <i style={'--i:' + i}></i>
        ))}
      </b>
    </div>
  )
}

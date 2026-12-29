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
    background: white;
    color: var(--ink);
  }
  svg {
    transform-origin: 50% 10%;
    animation: ring var(--d) var(--ease) infinite;
  }
  i {
    width: 2.6cqw;
    aspect-ratio: 1;
    background: #ff5465;
    top: 3.2cqw;
    left: 9.2cqw;
    border-radius: 50%;
    box-shadow: 0 0 0 0.55cqw white;
    animation: dot var(--d) var(--ease) infinite;
  }
  i:before {
    content: '';
    position: absolute;
    top: -0.2cqw;
    left: -7.3cqw;
    width: 10.5cqw;
    height: 7cqw;
    border: 0.6cqw solid;
    border-color: transparent var(--ink);
    border-radius: 50%;
    animation: waves var(--d) var(--ease) infinite;
  }
  @keyframes ring {
    0%,
    44%,
    100% {
      rotate: 0deg;
    }
    10%,
    27% {
      rotate: -25deg;
    }
    18%,
    35% {
      rotate: 25deg;
    }
  }
  @keyframes dot {
    0%,
    6%,
    100% {
      scale: 0;
    }
    15%,
    87% {
      scale: 1;
    }
  }
  @keyframes waves {
    0%,
    12% {
      scale: 0.7;
    }
    12%,
    42% {
      opacity: 1;
    }
    49%,
    100% {
      scale: 1.3;
      opacity: 0;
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
        <path d="M4 17h16l-2-4V9a6 6 0 1 0 -12 0v4ZM10 21h4" />
      </svg>
      Notify me
      <i />
    </div>
  )
}

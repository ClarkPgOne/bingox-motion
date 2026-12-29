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
    border-radius: 30cqw;
    animation: dip var(--d) var(--ease) infinite;
  }
  i {
    background: #ffbe4d;
    width: 4cqw;
    aspect-ratio: 1;
    border-radius: 1cqw;
    left: 6.2cqw;
    animation: fly var(--d) var(--ease) infinite;
  }
  b {
    top: -3cqw;
    right: 0;
    width: 7cqw;
    height: 7cqw;
    background: #262038;
    border-radius: 100%;
    font-size: 4cqw;
    animation: pop var(--d) var(--ease) infinite;
  }
  @keyframes fly {
    0%,
    12% {
      transform: translate(16cqw, -16cqw) rotate(-120deg);
      opacity: 0;
    }
    24% {
      translate: 6cqw -17cqw;
      opacity: 1;
    }
    43% {
      transform: none;
      opacity: 1;
    }
    49%,
    100% {
      opacity: 0;
    }
  }
  @keyframes dip {
    42%,
    58% {
      translate: 0 0;
    }
    49% {
      translate: 0 2cqw;
    }
  }
  @keyframes pop {
    0%,
    48%,
    93%,
    100% {
      scale: 0;
    }
    57% {
      scale: 1.25;
    }
    64%,
    84% {
      scale: 1;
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
        <path d="M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
      </svg>
      Add to cart
      <i />
      <b>1</b>
    </div>
  )
}

export const css = /* css */ `
  .view {
    background: #dbf5ed;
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
    width: 56cqw;
    background: #152c35;
    border-radius: 12cqw;
    overflow: hidden;
    padding-left: 12cqw;
  }
  i {
    left: 1cqw;
    width: 13cqw;
    height: 13cqw;
    background: var(--ink);
    border-radius: 50%;
    animation: slide var(--d) var(--ease) infinite;
  }
  i:before {
    content: '';
    position: absolute;
    inset: 0 50% 0 -48cqw;
    background: var(--ink);
  }
  svg {
    position: relative;
    grid-area: 1/1;
    animation: hide var(--d) var(--ease) infinite;
  }
  svg + svg {
    animation-name: show;
  }
  @keyframes slide {
    5%,
    100% {
      translate: 0;
    }
    54%,
    80% {
      translate: 41cqw;
      rotate: 0deg;
    }
  }
  @keyframes hide {
    0%,
    43%,
    89% {
      scale: 1;
    }
    54%,
    80% {
      scale: 0;
      rotate: -60deg;
    }
  }
  @keyframes show {
    0%,
    51%,
    92%,
    100% {
      scale: 0;
    }
    62%,
    79% {
      scale: 1.4;
    }
  }
`

export function Scene() {
  return (
    <div>
      Unlock
      <i>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
        </svg>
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
      </i>
    </div>
  )
}

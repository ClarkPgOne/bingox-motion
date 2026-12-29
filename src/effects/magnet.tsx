export const css = /* css */ `
  .view {
    background: radial-gradient(
      ellipse at center,
      color-mix(in srgb, var(--ink) 10%, #ffffff),
      #f3f8ff 74%
    );
  }
  .view::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(#4c74be45 0.7px, transparent 1px) center/4.6cqw 4.6cqw;
    mask-image: radial-gradient(ellipse, black, #0003);
  }
  .view:not([data-paused]) .art {
    cursor: none;
  }
  div.pill {
    display: flex;
    align-items: center;
    gap: 4.8cqw;
    padding: 0 6.2cqw;
    height: 14.6cqw;
    border-radius: 30cqw;
    background: var(--ink);
    color: white;
    font-size: 4.8cqw;
    font-weight: 550;
    letter-spacing: -0.16cqw;
    animation: pull var(--d) var(--ease) infinite;
    box-shadow:
      0 1.2cqw 8cqw color-mix(in srgb, var(--ink) 34%, transparent),
      inset 0 1px 0 #fff5;
    transition: transform 0.25s ease-out;
  }
  svg {
    width: 5.9cqw;
  }
  svg.cursor {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 6cqw;
    filter: drop-shadow(0 0.5cqw 0.9cqw #0008);
    animation: follow var(--d) var(--ease) infinite;
    pointer-events: none;
  }
  .view[data-over] div.pill {
    animation: none;
    transform: translate(calc(var(--x) * 13cqw), calc(var(--y) * 8cqw));
  }
  .view[data-over] .cursor {
    animation: none;
    transform: translate(calc(var(--x) * 50cqw), calc(var(--y) * 50cqh));
  }
  @keyframes pull {
    0%,
    100% {
      transform: translate(1cqw, 0);
    }
    48% {
      transform: translate(4.5cqw, 1cqw) scale(1.06);
    }
    78% {
      transform: translate(-1cqw, -1cqw);
    }
  }
  @keyframes follow {
    0%,
    100% {
      transform: translate(25cqw, 10cqw);
    }
    48% {
      transform: translate(13cqw, 2.2cqw);
    }
    78% {
      transform: translate(19cqw, 6cqw);
    }
  }
`

export function Scene() {
  return (
    <div class="mag">
      <div class="pill">
        Hover me
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M5 19 19 5M5 5h14v14"
            stroke="currentColor"
            stroke-width="2.3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <svg viewBox="0 0 24 27" class="cursor">
        <path
          d="m2 2 20 13-9 1-5 9Z"
          stroke="#101010"
          stroke-width="1.6"
          fill="white"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  )
}

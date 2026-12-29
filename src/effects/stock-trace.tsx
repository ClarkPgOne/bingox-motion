export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    border-radius: 4cqw;
    background: white;
    width: 60cqw;
    height: 36cqw;
    box-shadow: 0 3cqw 8cqw #1324491c;
    color: #232942;
    overflow: hidden;
    padding: 5cqw;
    font-size: 4cqw;
  }
  b {
    display: block;
  }
  i {
    display: block;
    font-style: normal;
  }
  svg {
    display: block;
    width: 100%;
  }
  small {
    font-size: 3cqw;
    font-weight: 500;
    color: #7b8498;
  }
  b {
    font-size: 7cqw;
  }
  svg {
    position: absolute;
    left: 0;
    bottom: 2cqw;
    color: var(--ink);
    stroke-dasharray: 360;
    animation: line var(--d) var(--ease) infinite;
  }
  i {
    position: absolute;
    right: 4cqw;
    top: 6cqw;
    padding: 1cqw 2cqw;
    background: #e1fbf0;
    color: #057650;
    font-weight: bold;
    border-radius: 4cqw;
    font-size: 3.4cqw;
    animation: pop var(--d) var(--ease) infinite;
  }
  @keyframes line {
    0%,
    100% {
      stroke-dashoffset: 350;
    }
    54%,
    81% {
      stroke-dashoffset: 0;
    }
  }
  @keyframes pop {
    0%,
    41%,
    100% {
      scale: 0;
    }
    57% {
      scale: 1.1;
    }
    68%,
    84% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <article>
      <small>Portfolio</small>
      <b>$8,640</b>
      <svg
        viewBox="0 0 300 70"
        fill="none"
        stroke="currentColor"
        stroke-width="5"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M0 60 40 50 52 56 84 36 119 52 143 40 159 43 176 23 206 37 237 22 254 27 300 4" />
      </svg>
      <i>+18%</i>
    </article>
  )
}

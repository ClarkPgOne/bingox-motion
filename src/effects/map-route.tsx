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
  article {
    height: 32cqw;
    background:
      repeating-linear-gradient(28deg, transparent 0 8cqw, #fff 8cqw 10cqw),
      repeating-linear-gradient(114deg, #cfe6da 0 13cqw, #fff 13cqw 14cqw);
    padding: 0;
  }
  svg {
    stroke: var(--ink);
    stroke-width: 6;
    fill: none;
    stroke-linejoin: round;
  }
  path {
    stroke-dasharray: 358;
    animation: route var(--d) var(--ease) infinite;
  }
  circle {
    fill: white;
  }
  i {
    position: absolute;
    width: 4cqw;
    height: 4cqw;
    border-radius: 50%;
    box-shadow: 0 0 0 2cqw #3d81ff40;
    border: 0.8cqw solid white;
    background: var(--ink);
    translate: -50% -50%;
    animation: trip var(--d) linear infinite;
  }
  path {
    animation-timing-function: linear;
  }
  @keyframes route {
    0% {
      stroke-dashoffset: 358;
    }
    75%,
    95% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 358;
    }
  }
  @keyframes trip {
    0%,
    100% {
      left: 6%;
      top: 86.25%;
    }
    15.5% {
      left: 30.67%;
      top: 86.25%;
    }
    27% {
      left: 30.67%;
      top: 51.875%;
    }
    43.8% {
      left: 57.33%;
      top: 51.875%;
    }
    54.5% {
      left: 57.33%;
      top: 20%;
    }
    75%,
    95% {
      left: 90%;
      top: 20%;
    }
  }
`

export function Scene() {
  return (
    <article>
      <svg viewBox="0 0 300 160">
        <path d="M18 138H92V83H172V32H270" />
        <circle cx="270" cy="32" r="10" />
      </svg>
      <i />
    </article>
  )
}

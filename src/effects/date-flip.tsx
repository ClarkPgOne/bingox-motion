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
    width: 37cqw;
    height: 40cqw;
    text-align: center;
    font-size: 19cqw;
    padding: 0;
    overflow: visible;
  }
  small {
    display: block;
    background: var(--ink);
    color: white;
    border-radius: 4cqw 4cqw 0 0;
    font-size: 4cqw;
    line-height: 12cqw;
    letter-spacing: 1cqw;
  }
  b,
  i {
    position: absolute;
    inset: 12cqw 0 0;
    font-weight: bold;
    line-height: 28cqw;
    background: white;
    border-radius: 0 0 4cqw 4cqw;
  }
  i {
    transform-origin: top;
    animation: tear var(--d) var(--ease) infinite;
  }
  @keyframes tear {
    0%,
    18%,
    100% {
      transform: none;
      opacity: 1;
    }
    38% {
      transform: perspective(80cqw) rotateX(-50deg);
      box-shadow: 0 3cqw 5cqw #1a203044;
    }
    65%,
    82% {
      transform: translate(-7cqw, 22cqw) rotate(18deg);
      opacity: 0;
    }
    83% {
      transform: none;
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      <small>JUNE</small>
      <b>19</b>
      <i>18</i>
    </article>
  )
}

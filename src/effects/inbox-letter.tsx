export const css = /* css */ `
  .view {
    background: #ffefe0;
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
    height: 29cqw;
    width: 46cqw;
    overflow: visible;
    padding: 0;
    border-radius: 2cqw;
    background: #d69036;
    translate: 0 6cqw;
  }
  i,
  b,
  em {
    position: absolute;
    inset: 0;
  }
  i {
    background: #ffcf69;
    clip-path: polygon(0 0, 100% 0, 50% 76%);
    transform-origin: top;
    animation: lid var(--d) var(--ease) infinite;
  }
  b {
    inset: 2cqw 3cqw 0;
    background: #fffcfa;
    text-align: center;
    border-radius: 2cqw;
    color: #ff5256;
    font-size: 10cqw;
    padding-top: 3cqw;
    animation: read var(--d) var(--ease) infinite;
  }
  em {
    background: linear-gradient(130deg, var(--ink), #ffd378);
    clip-path: polygon(0 0, 50% 64%, 100% 0, 100% 100%, 0 100%);
    border-radius: 2cqw;
  }
  @keyframes lid {
    0%,
    12%,
    95%,
    100% {
      transform: none;
      z-index: 2;
    }
    23%,
    84% {
      z-index: 2;
    }
    25%,
    82% {
      z-index: 0;
      transform: rotateX(150deg);
    }
  }
  @keyframes read {
    0%,
    25%,
    82%,
    100% {
      translate: 0;
    }
    43%,
    63% {
      translate: 0 -16cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i />
      <b>♥</b>
      <em />
    </article>
  )
}

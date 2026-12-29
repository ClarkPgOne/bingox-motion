export const css = /* css */ `
  .view {
    background: linear-gradient(#f8feff, #d6edff);
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  h2 {
    font-size: 22cqw;
    color: transparent;
    -webkit-text-stroke: 0.38cqw var(--ink);
  }
  h2:after,
  h2:before {
    content: 'Ocean';
    position: absolute;
    inset: 0;
    color: var(--ink);
    animation: fill var(--d) var(--ease) infinite;
  }
  h2:before {
    opacity: 0.38;
    animation-delay: calc(var(--d) * -0.12);
  }
  @keyframes fill {
    0%,
    100% {
      clip-path: polygon(0 75%, 19% 70%, 38% 76%, 58% 81%, 78% 77%, 100% 70%, 100% 100%, 0 100%);
    }
    28%,
    70% {
      clip-path: polygon(0 45%, 19% 52%, 38% 47%, 58% 41%, 78% 44%, 100% 52%, 100% 100%, 0 100%);
    }
    50% {
      clip-path: polygon(0 16%, 19% 11%, 38% 14%, 58% 19%, 78% 16%, 100% 10%, 100% 100%, 0 100%);
    }
  }
`

export function Scene() {
  return <h2>Ocean</h2>
}

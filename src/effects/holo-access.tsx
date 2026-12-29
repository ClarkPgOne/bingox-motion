export const css = /* css */ `
  .view {
    background: #e2e6ff;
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
    background: linear-gradient(125deg, #161927, #393854);
    color: white;
    transform: perspective(80cqw) rotateY(calc(var(--x) * 21deg)) rotateX(calc(var(--y) * -18deg));
    animation: tilt var(--d) var(--ease) infinite;
  }
  b {
    font-size: 9cqw;
    letter-spacing: -0.4cqw;
  }
  small {
    color: var(--ink);
    letter-spacing: 0.5cqw;
  }
  i {
    position: absolute;
    inset: -70%;
    background: linear-gradient(
      110deg,
      transparent 32%,
      #6ef5ff77,
      #eb8fff9e,
      var(--ink),
      transparent 64%
    );
    mix-blend-mode: screen;
    translate: calc(var(--x) * 21cqw);
    animation: holo var(--d) var(--ease) infinite;
  }
  @keyframes holo {
    0%,
    100% {
      transform: translateX(-36%);
    }
    50% {
      transform: translateX(38%);
    }
  }
  @keyframes tilt {
    0%,
    100% {
      rotate: -7deg;
    }
    50% {
      rotate: 7deg;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>PASS ✳</b>
      <small>ALL ACCESS</small>
      <i />
    </article>
  )
}

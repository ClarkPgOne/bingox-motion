export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  .art {
    perspective: 160cqw;
  }
  section {
    width: 76cqw;
    height: 43cqw;
    position: relative;
    border-radius: 3cqw;
    overflow: hidden;
    box-shadow: 0 2.4cqw 7cqw #121f5126;
    background: #1d2545;
  }
  i {
    font-style: normal;
  }
  b {
    display: grid;
    place-items: center;
    font-size: 7.5cqw;
    letter-spacing: -0.4cqw;
    background:
      radial-gradient(circle at 72% 27%, #fff4ad 0 6cqw, transparent 6.2cqw),
      linear-gradient(26deg, #e45253 26%, transparent 26.4%),
      linear-gradient(-32deg, #b0395c 31%, transparent 31.4%),
      linear-gradient(35deg, #ff9e66 48%, transparent 48.5%), linear-gradient(#ffd2ac, #ff8461);
    color: #fff;
    position: absolute;
    inset: 0;
    text-shadow: 0 0.4cqw 0.7cqw #1a16582b;
  }
  b:last-child,
  .night {
    background:
      radial-gradient(circle at 24% 28%, #e4feff 0 4cqw, transparent 4.2cqw),
      linear-gradient(-31deg, #181c53 29%, transparent 29.4%),
      linear-gradient(27deg, #242d81 22%, transparent 22.4%),
      linear-gradient(-30deg, var(--ink) 42%, transparent 42.4%), linear-gradient(#212452, var(--ink));
  }
  i {
    position: absolute;
    inset: 0;
    clip-path: inset(var(--r) calc(75% - var(--l)) calc(66.5% - var(--r)) var(--l));
    transform-origin: calc(var(--l) + 12.5%) calc(var(--r) + 16.667%);
    animation: flip var(--d) var(--ease) infinite;
    animation-fill-mode: backwards;
    animation-delay: calc(var(--d) * var(--i) * 0.043);
  }
  @keyframes flip {
    0%,
    6%,
    72%,
    100% {
      transform: scaleX(0);
    }
    26%,
    55% {
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Day</b>
      {Array.from({ length: 12 }, (_, i) => (
        <i
          style={
            '--i:' +
            ((i % 4) + Math.floor(i / 4)) +
            ';--l:' +
            (i % 4) * 25 +
            '%;--r:' +
            Math.floor(i / 4) * 33.333 +
            '%'
          }
        >
          <b>Night</b>
        </i>
      ))}
    </section>
  )
}

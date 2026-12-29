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
  b:last-child {
    animation: swap var(--d) linear infinite;
  }
  section:after,
  section:before {
    content: '';
    position: absolute;
    inset: 0 0 49%;
    background: #0e1222;
    z-index: 2;
    animation: shutter var(--d) var(--ease) infinite;
    --y0: -102%;
  }
  section:after {
    inset: 49% 0 0;
    --y0: 102%;
  }
  @keyframes shutter {
    0%,
    10%,
    40%,
    65%,
    96%,
    100% {
      translate: 0 var(--y0);
    }
    24%,
    27%,
    79%,
    82% {
      translate: 0 0;
    }
  }
  @keyframes swap {
    0%,
    24.99%,
    80%,
    100% {
      opacity: 0;
    }
    25%,
    79.99% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Day</b>
      <b>Night</b>
    </section>
  )
}

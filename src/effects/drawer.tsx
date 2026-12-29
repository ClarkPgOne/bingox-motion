export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    isolation: isolate;
    width: 66cqw;
    height: 40cqw;
    border-radius: 3cqw;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw #14234b15;
    background: white;
    display: grid;
    place-items: center;
  }
  section > b {
    display: grid;
    position: absolute;
    inset: 0;
    place-items: center;
    background: var(--ink);
    color: white;
    animation: move var(--d) var(--ease) infinite;
  }
  b,
  section {
    font: 700 10cqw Arial;
    letter-spacing: -0.5cqw;
  }
  section > b {
    width: 54%;
    font: 0/0 Arial;
    background:
      linear-gradient(#ffffffbb 0 0) 20% 28% / 64% 4% no-repeat,
      linear-gradient(#ffffffbb 0 0) 20% 45% / 64% 4% no-repeat,
      linear-gradient(#ffffffbb 0 0) 14% 62% / 43% 4% no-repeat,
      var(--ink);
  }
  section::before {
    content: '';
    position: absolute;
    inset: 0;
    background: #14264c55;
    animation: fade var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0%,
    100% {
      transform: translateX(-100%);
    }
    38%,
    65% {
      transform: translateX(0);
    }
  }
  @keyframes fade {
    0%,
    100% {
      opacity: 0;
    }
    30%,
    72% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      01<b>02</b>
    </section>
  )
}

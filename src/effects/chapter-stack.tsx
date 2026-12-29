export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    width: 71cqw;
    height: 45cqw;
    border-radius: 3cqw;
    background: white;
    overflow: hidden;
    box-shadow: 0 2cqw 6cqw #1b28451a;
    color: #1c2640;
  }
  b,
  i,
  em {
    display: block;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  b {
    font-size: 5cqw;
  }
  b {
    position: absolute;
    inset: 0;
    background: var(--ink);
    color: white;
    padding: 4cqw;
    border-radius: 3cqw;
    animation: back var(--d) linear infinite;
  }
  b:nth-child(2) {
    background: #a588fa;
    animation-name: second;
  }
  b:last-child {
    background: #ffb569;
    animation-name: third;
    color: #261436;
  }
  @keyframes back {
    to {
      scale: 0.88;
      transform-origin: top;
    }
  }
  @keyframes second {
    0%,
    7% {
      translate: 0 105%;
    }
    50% {
      translate: 0 27%;
    }
    100% {
      scale: 0.94;
      translate: 0 21%;
    }
  }
  @keyframes third {
    0%,
    50% {
      translate: 0 105%;
    }
    100% {
      translate: 0 49%;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>01  Intro</b>
      <b>02  Design</b>
      <b>03  Motion</b>
    </section>
  )
}

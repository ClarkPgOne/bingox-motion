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
  section {
    padding: 7cqw 5cqw;
  }
  b {
    font-size: 7cqw;
    line-height: 1.45;
    letter-spacing: -0.38cqw;
    color: transparent;
    background: linear-gradient(90deg, var(--ink) 50%, #dee4ed 50%) 100% 0/200%;
    background-clip: text;
    -webkit-background-clip: text;
    animation: read var(--d) linear infinite;
  }
  b + b {
    animation-name: next;
  }
  b:last-child {
    animation-name: last;
  }
  @keyframes read {
    33%,
    100% {
      background-position: 0;
    }
  }
  @keyframes next {
    0%,
    33% {
      background-position: 100%;
    }
    66%,
    100% {
      background-position: 0;
    }
  }
  @keyframes last {
    0%,
    66% {
      background-position: 100%;
    }
    100% {
      background-position: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Scroll slowly.</b>
      <b>Follow the light.</b>
      <b>Find your flow.</b>
    </section>
  )
}

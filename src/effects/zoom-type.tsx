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
    display: grid;
    place-items: center;
    background: radial-gradient(circle at 70% 60%, #ffbd86, var(--ink));
  }
  b {
    font-size: 13cqw;
    color: white;
    letter-spacing: -0.8cqw;
    animation: appear var(--d) linear infinite;
  }
  em {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: #150b39;
    font: 900 37cqw/1 Arial;
    animation: push var(--d) linear infinite;
  }
  @keyframes push {
    0% {
      scale: 0.8;
    }
    80%,
    100% {
      scale: 5;
      opacity: 0;
    }
  }
  @keyframes appear {
    0%,
    25% {
      scale: 0.18;
      opacity: 0;
    }
    66%,
    100% {
      scale: 1;
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Beyond</b>
      <em>O</em>
    </section>
  )
}

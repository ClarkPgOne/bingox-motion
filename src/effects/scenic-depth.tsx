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
    background: linear-gradient(#93def9, #fff1ba);
    width: 100%;
    height: 100%;
    border-radius: 0;
  }
  b {
    position: absolute;
    top: 27%;
    font-size: 14cqw;
    color: white;
    left: 27%;
    letter-spacing: -1cqw;
    animation: title var(--d) linear infinite;
  }
  em {
    position: absolute;
    left: 11%;
    top: 30%;
    width: 13cqw;
    height: 13cqw;
    border-radius: 50%;
    background: #ffed92;
    animation: sun var(--d) linear infinite;
  }
  i {
    position: absolute;
    inset: 0 -20% -60%;
    clip-path: polygon(0 0, 18% 13%, 36% 5%, 51% 18%, 77% 1%, 100% 12%, 100% 100%, 0 100%);
    opacity: calc(0.5 + var(--i) * 0.22);
    background: color-mix(in srgb, var(--ink), black calc(23% * var(--i)));
    animation: move var(--d) linear infinite;
    translate: 0 calc(27cqw + var(--i) * 13cqw);
  }
  i:nth-of-type(2) {
    scale: -1 1;
  }
  @keyframes move {
    to {
      translate: 0 calc(16cqw + var(--i) * 4cqw);
    }
  }
  @keyframes title {
    to {
      translate: 0 -12cqw;
    }
  }
  @keyframes sun {
    to {
      translate: 1cqw -14cqw;
    }
  }
`

export function Scene() {
  return (
    <section>
      <em />
      <b>Alpine</b>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}

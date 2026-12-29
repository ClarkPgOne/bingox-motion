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
    background:
      linear-gradient(42deg, #251955 27%, transparent 27.4%),
      linear-gradient(-30deg, var(--ink) 33%, transparent 33.4%),
      radial-gradient(circle at 58% 34%, #ffe48b 0 8cqw, transparent 8.2cqw),
      linear-gradient(140deg, #ff8f78, #f0c4ec);
  }
  b:first-child {
    filter: grayscale(1);
  }
  b + b {
    animation: color var(--d) linear infinite;
  }
  i {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 0.7cqw;
    background: white;
    animation: split var(--d) linear infinite;
  }
  i:after {
    content: '↔';
    position: absolute;
    top: 40%;
    translate: -46%;
    padding: 1cqw 1.8cqw;
    border-radius: 50%;
    background: white;
    font-size: 5cqw;
  }
  @keyframes color {
    from {
      clip-path: inset(0 96% 0 0);
    }
    to {
      clip-path: inset(0 4% 0 0);
    }
  }
  @keyframes split {
    from {
      left: 4%;
    }
    to {
      left: 96%;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      <b />
      <i />
    </section>
  )
}

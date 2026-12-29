export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    width: 72cqw;
    height: 42cqw;
    border-radius: 3cqw;
    background: white;
    position: relative;
    overflow: hidden;
    color: #222537;
    box-shadow: 0 1.8cqw 4cqw #24385912;
  }
  i,
  b,
  em {
    position: absolute;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  article {
    display: grid;
    place-items: center;
    background: linear-gradient(30deg, #ffd094, #ffeac4);
  }
  section {
    position: relative;
    width: 29cqw;
    height: 29cqw;
    border-radius: 50%;
    border: 1.5cqw solid #364266;
    background: repeating-conic-gradient(#303442 0 2deg, white 2deg 30deg);
    box-shadow: 0 2cqw 4cqw #42191077;
    animation: inspect var(--d) linear infinite;
    rotate: -24deg;
  }
  section:before {
    content: '';
    position: absolute;
    inset: 2.5cqw;
    background: white;
    border-radius: 50%;
  }
  article:before {
    content: '';
    position: absolute;
    width: 16cqw;
    height: 72cqw;
    background: var(--ink);
    rotate: -24deg;
    animation: band var(--d) linear infinite;
  }
  i,
  b,
  em {
    bottom: 50%;
    left: 48%;
    width: 0.8cqw;
    height: 10cqw;
    transform-origin: bottom;
  }
  i {
    rotate: 63deg;
  }
  b,
  em {
    background: #181d37;
    height: 7cqw;
    rotate: -35deg;
  }
  em {
    height: 8cqw;
    rotate: 150deg;
  }
  @keyframes inspect {
    to {
      scale: 2.54;
      rotate: 0deg;
    }
  }
  @keyframes band {
    to {
      scale: 2.6;
      rotate: 0deg;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section>
        <i />
        <b />
        <em />
      </section>
    </article>
  )
}

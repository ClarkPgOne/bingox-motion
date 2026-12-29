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
    padding: 4cqw;
  }
  section {
    font-size: 4.7cqw;
    position: relative;
    font-weight: bold;
    height: 25cqw;
    animation: close var(--d) linear infinite;
    overflow: hidden;
    padding-top: 3cqw;
    border-bottom: 1px solid #dedee8;
  }
  section + section {
    animation-direction: reverse;
  }
  i {
    inset: 11cqw 8cqw 0 0;
    background: repeating-linear-gradient(#e0ebef 0 2.5cqw, transparent 2.5cqw 5cqw);
  }
  b {
    right: 0;
    color: var(--ink);
    animation: sign var(--d) linear infinite;
  }
  section + section b {
    animation-direction: reverse;
  }
  @keyframes close {
    to {
      height: 10cqw;
    }
  }
  @keyframes sign {
    from {
      rotate: 45deg;
    }
    to {
      rotate: 0deg;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section>
        What is Motion?
        <i />
        <b>+</b>
      </section>
      <section>
        How to start?
        <i />
        <b>+</b>
      </section>
    </article>
  )
}

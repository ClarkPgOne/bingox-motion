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
  b {
    inset: 0;
    display: grid;
    place-items: center;
    color: white;
    font-size: 9cqw;
    letter-spacing: -0.4cqw;
    background:
      repeating-radial-gradient(circle at 85% 105%, #ffffff30 0 1.4cqw, transparent 1.5cqw 4cqw),
      linear-gradient(136deg, var(--ink), #ffb341);
    animation: reveal var(--d) linear infinite;
  }
  @keyframes reveal {
    from {
      clip-path: inset(22% 28% round 14cqw);
    }
    to {
      clip-path: inset(0% round 0);
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>Focus</b>
    </article>
  )
}

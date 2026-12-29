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
    padding: 5cqw;
  }
  b {
    letter-spacing: -0.1cqw;
  }
  div {
    display: flex;
    align-items: end;
    height: 26cqw;
    gap: 2.2cqw;
    border-bottom: 0.4cqw solid #eaf0f8;
    background: repeating-linear-gradient(transparent 0 8cqw, #edf0f7 8cqw 8.4cqw);
  }
  i {
    flex: 1;
    height: var(--h);
    border-radius: 1.1cqw 1.1cqw 0 0;
    opacity: calc(0.46 + 0.09 * var(--i));
    transform-origin: bottom;
    animation: grow var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.035);
    animation-fill-mode: backwards;
  }
  @keyframes grow {
    from {
      scale: 1 0.06;
    }
    74%,
    100% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Sales</b>
      <div>
        {[20, 46, 35, 85, 56, 68, 94].map((h, i) => (
          <i style={'--h:' + h + '%;--i:' + i} />
        ))}
      </div>
    </section>
  )
}

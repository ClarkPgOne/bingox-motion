export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    overflow: hidden;
    width: 76cqw;
    height: 43cqw;
    border-radius: 3cqw;
    background: #fff;
    box-shadow: 0 2cqw 4cqw #17358914;
    color: #1c2539;
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
  }
  article {
    background: #162038;
  }
  b {
    left: 5cqw;
    top: 10cqw;
    font: 500 5cqw/1.5 monospace;
    color: #6ce2d0;
    white-space: pre;
  }
  i {
    display: grid;
    place-items: center;
    inset: 0 -30cqw 0 42cqw;
    background: radial-gradient(ellipse 20cqw 8cqw, var(--ink) 92%, transparent 93%), #ffeff1;
    color: white;
    font-size: 5cqw;
    font-weight: 700;
    animation: preview var(--d) linear infinite;
  }
  @keyframes preview {
    from {
      translate: 26cqw;
    }
    to {
      translate: -36cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>
        &lt;Button&gt;
        <br /> Launch
        <br />
        &lt;/Button&gt;
      </b>
      <i>Launch</i>
    </article>
  )
}

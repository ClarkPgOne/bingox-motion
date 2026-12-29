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
    background: #252942;
    color: white;
  }
  b {
    text-align: center;
    margin-top: 6cqw;
  }
  span,
  i {
    position: absolute;
    white-space: nowrap;
    left: 10%;
    width: 260%;
    top: 18cqw;
    font: bold 4cqw monospace;
    animation: run var(--d) linear infinite;
  }
  i {
    top: 25cqw;
    height: 7cqw;
    background: repeating-linear-gradient(90deg, white 0 0.5cqw, transparent 0.5cqw 3cqw);
  }
  em {
    position: absolute;
    top: 24cqw;
    left: 49%;
    height: 13cqw;
    width: 1.3cqw;
    border-radius: 2cqw;
    background: var(--ink);
  }
  em:before {
    content: '';
    position: absolute;
    left: -1.4cqw;
    width: 4cqw;
    height: 3cqw;
    background: var(--ink);
    clip-path: polygon(0 0, 100% 0, 50% 100%);
  }
  @keyframes run {
    to {
      translate: -60%;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Distance</b>
      <span>0　　 10　　 20　　 30　　 40　　 50　　 60</span>
      <i />
      <em />
    </section>
  )
}

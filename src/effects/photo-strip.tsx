export const css = /* css */ `
  .view {
    background: #f8e9d5;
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
    width: 100%;
    height: 40cqw;
    background: #1d1b29;
    border-radius: 0;
    rotate: -7deg;
  }
  div {
    position: absolute;
    display: flex;
    gap: 2cqw;
    inset: 0 auto 0 0;
    align-items: center;
    animation: reel var(--d) linear infinite;
  }
  div:before,
  div:after {
    content: '';
    position: absolute;
    inset: 1cqw 0 auto;
    height: 2.2cqw;
    background: repeating-linear-gradient(90deg, #ffe8c7 0 2.4cqw, transparent 2.4cqw 5cqw);
  }
  div:after {
    top: auto;
    bottom: 1cqw;
  }
  i {
    width: 37cqw;
    height: 29cqw;
    background:
      radial-gradient(circle at 65% 31%, #fffabb 0 3cqw, transparent 3.2cqw),
      linear-gradient(28deg, #842847 32%, transparent 33%),
      linear-gradient(-36deg, #be5553 38%, transparent 39%), linear-gradient(#ffddbf, var(--ink));
    filter: hue-rotate(calc(var(--i) * 72deg));
  }
  @keyframes reel {
    to {
      translate: -56%;
    }
  }
`

export function Scene() {
  return (
    <section>
      <div>
        {Array.from({ length: 6 }, (_, i) => (
          <i style={'--i:' + i}></i>
        ))}
      </div>
    </section>
  )
}

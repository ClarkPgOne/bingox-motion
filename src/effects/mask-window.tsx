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
    background: #282345;
  }
  i {
    inset: 0;
    background:
      radial-gradient(circle at 50% 49%, #fff09f 15%, transparent 15.5%),
      linear-gradient(10deg, #5e2751 26%, transparent 26.5%),
      linear-gradient(-13deg, #d24746 33%, transparent 33.5%), linear-gradient(var(--ink), #ffc36f);
    animation: mask var(--d) linear infinite;
  }
  @keyframes mask {
    from {
      clip-path: inset(6cqw 27cqw 4cqw round 12cqw 12cqw 0 0);
    }
    to {
      clip-path: inset(0 0 0 round 0);
    }
  }
`

export function Scene() {
  return (
    <article>
      <i />
    </article>
  )
}

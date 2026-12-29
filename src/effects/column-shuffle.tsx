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
  b {
    left: 6cqw;
    top: 12cqw;
    font: 800 7cqw/1 Arial;
    animation: title var(--d) linear infinite;
  }
  i {
    inset: 4cqw 4cqw 4cqw 38cqw;
    border-radius: 2cqw;
    background: repeating-radial-gradient(ellipse at bottom left, var(--ink) 0 3cqw, #ffa66b 3.1cqw 6cqw);
    animation: image var(--d) linear infinite;
  }
  @keyframes title {
    45% {
      scale: 0.6;
      translate: 13cqw;
      opacity: 0.3;
    }
    to {
      translate: 34cqw;
    }
  }
  @keyframes image {
    50% {
      scale: 0.84 1.4;
      translate: -17cqw;
      rotate: 12deg;
    }
    to {
      translate: -34cqw;
      rotate: 90deg;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>
        Studio
        <br />
        Series
      </b>
      <i />
    </article>
  )
}

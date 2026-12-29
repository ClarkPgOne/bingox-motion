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
    font: 900 14cqw/1 Arial;
    top: 7cqw;
    width: 100%;
    text-align: center;
    animation: out var(--d) linear infinite;
  }
  b + b {
    top: 21cqw;
    animation: back var(--d) linear infinite;
  }
  i {
    width: 7cqw;
    height: 7cqw;
    background: var(--ink);
    border-radius: 50%;
    left: 34cqw;
    top: 18cqw;
    animation: spot var(--d) linear infinite;
  }
  @keyframes out {
    to {
      translate: 62cqw;
    }
  }
  @keyframes back {
    to {
      translate: -62cqw;
    }
  }
  @keyframes spot {
    0% {
      scale: 0;
    }
    66% {
      scale: 4;
    }
    to {
      scale: 14;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>MAKE</b>
      <b>SPACE</b>
      <i />
    </article>
  )
}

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
  i {
    left: 29cqw;
    top: 3cqw;
    width: 19cqw;
    height: 37cqw;
    border-radius: 4cqw;
    background: linear-gradient(35deg, var(--ink) 47%, #9fe8fd 47%, #c9caff);
    border: 1cqw solid #161d35;
    animation: shift var(--d) linear infinite;
  }
  i:after {
    content: '';
    height: 1.6cqw;
    width: 7cqw;
    border-radius: 3cqw;
    background: #161d35;
    position: absolute;
    top: 1cqw;
    left: 5cqw;
  }
  b {
    left: 40cqw;
    top: 7cqw;
    font-size: 5cqw;
    line-height: 2;
    animation: info var(--d) linear infinite;
  }
  @keyframes shift {
    from {
      scale: 1.4;
      rotate: -22deg;
    }
    to {
      translate: -18cqw;
    }
  }
  @keyframes info {
    0%,
    26% {
      opacity: 0;
      translate: 30cqw;
    }
    to {
      opacity: 1;
      translate: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i />
      <b>
        6.7″
        <br />
        128 GB
        <br />
        120 Hz
      </b>
    </article>
  )
}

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
  b {
    position: absolute;
    top: 13cqw;
    left: 8cqw;
    width: 55cqw;
    height: 18cqw;
    border-radius: 3cqw;
    background: #f0ebfc;
    display: flex;
    align-items: center;
    padding: 3cqw;
    gap: 4cqw;
    animation: focus var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.5);
    animation-fill-mode: both;
  }
  i {
    border-radius: 2cqw;
    width: 12cqw;
    height: 12cqw;
    filter: hue-rotate(calc(90deg * var(--i)));
  }
  em {
    width: 28cqw;
    height: 2cqw;
    background: #9672bb;
    box-shadow: 0 4cqw #ccbddd;
    translate: 0 -2cqw;
  }
  b:first-child {
    animation-name: start;
  }
  b:last-child {
    animation-delay: 0s;
    animation-name: last;
  }
  @keyframes start {
    0% {
      transform: none;
    }
    50%,
    100% {
      transform: translateY(-24cqw) scale(0.8);
      filter: blur(0.7cqw);
    }
  }
  @keyframes focus {
    0% {
      transform: translateY(24cqw) scale(0.8);
      filter: blur(0.7cqw);
    }
    50% {
      transform: none;
      filter: none;
    }
    100% {
      transform: translateY(-24cqw) scale(0.8);
      filter: blur(0.7cqw);
    }
  }
  @keyframes last {
    0%,
    50% {
      transform: translateY(24cqw) scale(0.8);
      filter: blur(0.7cqw);
    }
    100% {
      transform: none;
    }
  }
  b:nth-child(2) {
    animation-delay: 0s;
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 3 }, (_, i) => (
        <b style={'--i:' + i}>
          <i />
          <em />
        </b>
      ))}
    </section>
  )
}

export const css = /* css */ `
  .view {
    background: linear-gradient(120deg, #dfecff, #c6cafa);
    color: var(--ink);
  }
  article {
    position: relative;
    border-radius: 4cqw;
    background: white;
    width: 60cqw;
    height: 36cqw;
    box-shadow: 0 3cqw 8cqw #1324491c;
    color: #232942;
    overflow: hidden;
    padding: 5cqw;
    font-size: 4cqw;
  }
  b {
    display: block;
  }
  i {
    display: block;
    font-style: normal;
  }
  svg {
    display: block;
    width: 100%;
  }
  small {
    font-size: 3cqw;
    font-weight: 500;
    color: #7b8498;
  }
  article {
    height: 44cqw;
    rotate: -6deg;
    animation: open var(--d) var(--ease) infinite;
  }
  small {
    color: var(--ink);
    letter-spacing: 0.3cqw;
  }
  b {
    font-size: 6.5cqw;
    padding: 3cqw 0;
  }
  i {
    margin: 0 -5cqw;
    height: 17cqw;
    border-top: 0.44cqw dashed #b2bbd8;
    background: repeating-linear-gradient(
        90deg,
        var(--ink) 0 0.6cqw,
        transparent 0.6cqw 1.5cqw,
        #182146 1.5cqw 2cqw,
        transparent 2cqw 2.5cqw,
        #182146 2.5cqw 4cqw,
        transparent 4cqw 4.9cqw
      )
      center / 84% 54% no-repeat;
    transform-origin: top;
    animation: reveal var(--d) var(--ease) infinite;
  }
  @keyframes open {
    0%,
    100% {
      height: 25cqw;
      rotate: 4deg;
    }
    34%,
    76% {
      height: 44cqw;
      rotate: -6deg;
    }
  }
  @keyframes reveal {
    0%,
    100% {
      transform: perspective(70cqw) rotateX(-93deg);
    }
    36%,
    73% {
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <article>
      <small>BOARDING PASS</small>
      <b>SHA  ✈  NRT</b>
      <i />
    </article>
  )
}

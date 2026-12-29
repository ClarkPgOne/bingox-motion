export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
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
    background: linear-gradient(130deg, var(--ink), #89dfff);
    color: white;
  }
  small {
    color: white;
    font-size: 4cqw;
  }
  b {
    font-size: 12cqw;
    margin-top: 5cqw;
    font-weight: 500;
  }
  i {
    position: absolute;
    top: 7cqw;
    right: 8cqw;
    width: 16cqw;
    height: 16cqw;
    border-radius: 50%;
    background: linear-gradient(#fff9bb, #ffae23);
    box-shadow: 0 0 9cqw #fff195;
    animation: sun var(--d) var(--ease) infinite;
  }
  em {
    position: absolute;
    right: 6cqw;
    top: 19cqw;
    width: 20cqw;
    height: 7.5cqw;
    background: #fff;
    border-radius: 10cqw;
    animation: drift var(--d) var(--ease) infinite;
  }
  em:after,
  em:before {
    content: '';
    position: absolute;
    left: 4cqw;
    background: white;
    width: 10cqw;
    height: 10cqw;
    top: -5cqw;
    border-radius: 50%;
  }
  em:after {
    left: 11cqw;
    width: 7cqw;
    height: 7cqw;
    top: -2cqw;
  }
  @keyframes sun {
    50% {
      translate: -4cqw 7cqw;
      scale: 0.76;
    }
  }
  @keyframes drift {
    50% {
      translate: -6cqw -2cqw;
      opacity: 0.84;
    }
  }
`

export function Scene() {
  return (
    <article>
      <small>Hangzhou</small>
      <b>24°</b>
      <i />
      <em />
    </article>
  )
}

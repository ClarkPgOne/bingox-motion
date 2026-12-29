export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    width: 45cqw;
    height: 15cqw;
    border-radius: 5cqw;
    background: var(--ink);
    color: #fff;
    position: relative;
    display: grid;
    place-items: center;
    font-weight: 650;
    font-size: 4.7cqw;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 23%, transparent);
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
  }
  svg {
    width: 6cqw;
    display: block;
  }
  section {
    background: white;
    color: var(--ink);
  }
  b {
    width: 11cqw;
    height: 11cqw;
    top: 2cqw;
    border-radius: 3.4cqw;
    background: var(--ink);
    color: white;
    font-size: 7cqw;
  }
  b:first-child {
    left: 2cqw;
    animation: minus var(--d) var(--ease) infinite;
  }
  b:last-child {
    right: 2cqw;
    animation: plus var(--d) var(--ease) infinite;
  }
  span {
    overflow: hidden;
    width: 10cqw;
    height: 8cqw;
    line-height: 8cqw;
    font-size: 6cqw;
  }
  em {
    top: 0;
    animation: change var(--d) var(--ease) infinite;
  }
  @keyframes change {
    15%,
    90% {
      translate: 0;
    }
    28%,
    65% {
      translate: 0 -8cqw;
    }
  }
  @keyframes plus {
    0%,
    28% {
      scale: 1;
    }
    15% {
      scale: 0.82;
    }
  }
  @keyframes minus {
    57%,
    85% {
      scale: 1;
    }
    66% {
      scale: 0.82;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>−</b>
      <span>
        <em>
          1<br />2
        </em>
      </span>
      <b>+</b>
    </section>
  )
}

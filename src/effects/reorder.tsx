export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    border-radius: 3.6cqw;
    width: 54cqw;
    padding: 4cqw;
    background: #fff;
    box-shadow: 0 2cqw 7cqw #283a681a;
    color: #192644;
    position: relative;
    font-size: 4.4cqw;
  }
  b {
    font-size: 4.6cqw;
    letter-spacing: -0.15cqw;
  }
  i {
    display: block;
    height: 1.9cqw;
    background: #e2e8f5;
    border-radius: 4cqw;
    margin: 2.4cqw 0;
  }
  i:last-child {
    width: 62%;
  }
  em {
    display: block;
    width: 7cqw;
    height: 7cqw;
    border-radius: 50%;
    background: linear-gradient(135deg, #fff7, var(--ink)), var(--ink);
    margin-bottom: 2cqw;
  }
  section {
    display: flex;
    align-items: center;
    margin: 2cqw;
    padding: 3cqw;
    height: 15cqw;
    gap: 3cqw;
    font-weight: 600;
    animation: move var(--d) var(--ease) infinite;
    --dir: 1;
  }
  em {
    margin: 0;
  }
  section + section {
    --dir: -1;
  }
  section + section em {
    background: #5684fc;
  }
  @keyframes move {
    0%,
    100% {
      transform: translate(0);
    }
    25%,
    77% {
      transform: translate(calc(11cqw * var(--dir)), calc(8.5cqw * var(--dir)))
        rotate(calc(-9deg * var(--dir)));
    }
    44%,
    60% {
      transform: translateY(calc(17cqw * var(--dir)));
    }
  }
`

export function Scene() {
  return (
    <div>
      <section>
        <em />
        Design
      </section>
      <section>
        <em />
        Develop
      </section>
    </div>
  )
}

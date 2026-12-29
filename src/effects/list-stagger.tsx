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
    height: 11cqw;
    gap: 3cqw;
    padding: 2cqw;
    margin: 1.8cqw;
    border-radius: 2.6cqw;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.05);
  }
  em {
    margin: 0;
    opacity: calc(1 - var(--i) * 0.22);
  }
  i {
    width: 28cqw;
  }
  i:last-child {
    width: 7cqw;
  }
  @keyframes move {
    0%,
    88%,
    100% {
      opacity: 0;
      transform: translateX(17cqw);
    }
    22%,
    70% {
      opacity: 1;
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 3 }, (_, i) => (
        <section style={`--i:${i}`}>
          <em />
          <i />
          <i />
        </section>
      ))}
    </div>
  )
}

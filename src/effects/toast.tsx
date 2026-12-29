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
    gap: 3cqw;
    align-items: center;
    overflow: hidden;
    animation: move var(--d) var(--ease) infinite;
  }
  em {
    margin: 0;
    color: white;
    text-align: center;
    font: 600 5cqw/7cqw Arial;
  }
  section:after {
    position: absolute;
    content: '';
    height: 0.8cqw;
    background: var(--ink);
    bottom: 0;
    left: 0;
    animation: count var(--d) var(--ease) infinite;
  }
  @keyframes count {
    0%,
    22% {
      width: 100%;
    }
    80%,
    100% {
      width: 0;
    }
  }
  @keyframes move {
    0%,
    100% {
      opacity: 0;
      transform: translateY(14cqw);
    }
    20%,
    80% {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

export function Scene() {
  return (
    <section>
      <em>✓</em>Saved
    </section>
  )
}

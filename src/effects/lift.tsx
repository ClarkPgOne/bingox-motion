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
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    44%,
    62% {
      transform: translateY(-3cqw);
      box-shadow: 0 6cqw 9cqw color-mix(in srgb, var(--ink) 23%, transparent);
    }
  }
`

export function Scene() {
  return (
    <section>
      <em />
      <b>BingoX</b>
      <i />
      <i />
    </section>
  )
}

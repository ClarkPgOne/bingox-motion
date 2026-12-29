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
  div.more {
    overflow: hidden;
    animation: move var(--d) var(--ease) infinite;
  }
  em {
    display: inline-block;
    vertical-align: middle;
    margin: 0 3cqw 0 0;
  }
  @keyframes move {
    0%,
    19%,
    94%,
    100% {
      height: 0;
      opacity: 0;
    }
    48%,
    69% {
      height: 17cqw;
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <em />
      <b>Details</b>
      <div class="more">
        <i />
        <i />
        <i />
      </div>
    </section>
  )
}

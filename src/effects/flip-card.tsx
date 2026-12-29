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
  .box {
    display: grid;
    perspective: 120cqw;
  }
  section {
    grid-area: 1/1;
    backface-visibility: hidden;
    animation: move var(--d) var(--ease) infinite;
  }
  section.back {
    animation-delay: calc(var(--d) * -0.5);
    display: grid;
    place-items: center;
    background: linear-gradient(120deg, #a47afc, var(--ink));
    color: white;
    font-size: 8cqw;
  }
  @keyframes move {
    0%,
    29% {
      transform: rotateY(0);
    }
    50%,
    79% {
      transform: rotateY(180deg);
    }
    100% {
      transform: rotateY(360deg);
    }
  }
`

export function Scene() {
  return (
    <div class="box">
      <section>
        <em />
        <b>BingoX</b>
        <i />
        <i />
      </section>
      <section class="back">Motion</section>
    </div>
  )
}

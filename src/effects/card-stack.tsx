export const css = /* css */ `
  .view {
    background: linear-gradient(145deg, #fffbf3, #fff1df);
  }
  .fan {
    position: relative;
    width: 32cqw;
    height: 38cqw;
    transform: rotate(calc(var(--x) * 10deg));
    transition: transform 0.3s;
  }
  article {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 3.3cqw;
    border: 0.7cqw solid #fff;
    box-shadow:
      0 2.8cqw 5cqw #70391326,
      0 0 1cqw #7733210e;
    background: linear-gradient(25deg, #f05474, #ffa2a0 60%, #ffdabb);
    transform-origin: 50% 82%;
    animation: left var(--d) var(--ease) infinite;
  }
  article:nth-child(2) {
    background: linear-gradient(25deg, #ffa539, #ffd563 67%, #ffe09a);
    animation-name: right;
  }
  article:last-child {
    background: linear-gradient(20deg, #de334e, var(--ink) 54%, #ffbd78 92%);
    animation-name: up;
  }
  @keyframes left {
    0%,
    100% {
      transform: translate(-7cqw, 1cqw) rotate(-18deg);
    }
    50% {
      transform: translate(-12cqw, 2cqw) rotate(-26deg);
    }
  }
  @keyframes right {
    0%,
    100% {
      transform: translate(7cqw, 1cqw) rotate(18deg);
    }
    50% {
      transform: translate(12cqw, 2cqw) rotate(26deg);
    }
  }
  @keyframes up {
    0%,
    100% {
      transform: translateY(-1cqw) rotate(-3deg);
    }
    50% {
      transform: translateY(-3cqw) rotate(3deg);
    }
  }
  b {
    position: absolute;
    right: 18%;
    top: 17%;
    width: 8.8cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #fff5c1;
    box-shadow: 0 0 4cqw #fff2b6a3;
  }
  i {
    position: absolute;
    inset: 50% -40% -30%;
    border-radius: 45% 55% 0 0;
    transform: rotate(-21deg);
    background: linear-gradient(165deg, #dc4641, #ff8b53 65%);
    mix-blend-mode: multiply;
    opacity: 0.65;
  }
  i:nth-of-type(2) {
    inset: 60% -30% -40%;
    transform: rotate(18deg);
    background: linear-gradient(172deg, #ee4949, #c53b4a);
    opacity: 0.8;
  }
  i:last-child {
    inset: 76% -50% -50%;
    transform: rotate(-22deg);
    background: #961f5c;
    opacity: 0.75;
  }
`

export function Scene() {
  return (
    <div class="fan">
      {Array.from({ length: 3 }, (_, i) => (
        <article>
          <b />
          <i />
          <i />
          <i />
        </article>
      ))}
    </div>
  )
}

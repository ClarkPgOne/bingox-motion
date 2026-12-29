export const css = /* css */ `
  .view {
    background: radial-gradient(ellipse at 50% 48%, #22242d 0%, #111216 48%, #0d0e11 82%);
  }
  h2 {
    position: relative;
    display: flex;
    margin: 0;
    font:
      italic 800 20cqw/1.28 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -1.45cqw;
    transform: skewX(-3deg);
    padding-right: 1.8cqw;
  }
  i {
    display: block;
    color: transparent;
    background: linear-gradient(
      173deg,
      #565e72 5%,
      white 18%,
      var(--ink) 28%,
      #838894 40%,
      #434856 46%,
      #fff 51%,
      var(--ink) 59%,
      #656972 72%,
      #fcfcff 79%,
      #45475c 91%
    );
    background-size: 100% 175%;
    background-position: 50% 45%;
    background-clip: text;
    -webkit-background-clip: text;
    animation: polish var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * -0.053 * var(--i));
    filter: drop-shadow(0.15cqw 0.25cqw 0.05cqw #949aaf) drop-shadow(0 1.6cqw 1.1cqw #0007);
  }
  @keyframes polish {
    0%,
    100% {
      background-position: 50% 18%;
    }
    50% {
      background-position: 50% 80%;
    }
  }
  b {
    position: absolute;
    width: 7cqw;
    height: 7cqw;
    top: 0;
    right: 1.5cqw;
    background: white;
    clip-path: polygon(
      50% 0,
      55% 38%,
      66% 45%,
      100% 50%,
      62% 55%,
      55% 65%,
      50% 100%,
      44% 62%,
      36% 55%,
      0 50%,
      40% 44%,
      46% 33%
    );
    animation: spark calc(var(--d) * 0.5) var(--ease) infinite;
  }
  b:last-child {
    left: 1cqw;
    top: 19cqw;
    animation-delay: calc(var(--d) * -0.25);
    width: 4cqw;
    height: 4cqw;
  }
  @keyframes spark {
    0%,
    100% {
      transform: scale(0.25) rotate(-40deg);
      opacity: 0.35;
    }
    50% {
      transform: scale(1.1) rotate(30deg);
    }
  }
`

export function Scene() {
  return (
    <h2>
      {[...'Motion'].map((letter, i) => (
        <i style={`--i:${i}`}>{letter}</i>
      ))}
      <b />
      <b />
    </h2>
  )
}

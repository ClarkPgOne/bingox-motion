export const css = /* css */ `
  .view {
    background: radial-gradient(ellipse at 50% 0%, #faf8ff, #f2efff 90%);
  }
  h2 {
    margin: 0;
    padding: 0 0.1em 0.1em 0;
    letter-spacing: -1.28cqw;
    font:
      750 19cqw/1.3 'Helvetica Neue',
      Arial,
      sans-serif;
    position: relative;
    transform: skewX(-10deg);
    color: transparent;
    background: linear-gradient(
      107deg,
      #9460fa,
      var(--ink) 15%,
      #68b6ff 22%,
      var(--ink) 30%,
      #9d4aff 46%,
      #c478fd 49%,
      #9257fa 50%,
      var(--ink) 65%,
      #68b6ff 72%,
      var(--ink) 80%,
      #9d4aff 96%,
      #c478fd 99%,
      #9257fa
    );
    background-size: 220% 100%;
    background-clip: text;
    -webkit-background-clip: text;
    animation: gloss var(--d) var(--ease) infinite;
  }
  @keyframes gloss {
    from {
      background-position: 100% center;
    }
    to {
      background-position: 8.33333% center;
    }
  }
  b {
    position: absolute;
    width: 6.2cqw;
    height: 6.2cqw;
    right: -4cqw;
    top: -0.5cqw;
    background: linear-gradient(#bf8aff, var(--ink));
    clip-path: polygon(
      50% 0,
      60% 27%,
      73% 40%,
      100% 50%,
      73% 60%,
      60% 73%,
      50% 100%,
      40% 73%,
      27% 60%,
      0 50%,
      27% 40%,
      40% 27%
    );
    animation: glint var(--d) ease-in-out infinite;
  }
  b:last-child {
    right: -7cqw;
    top: 5cqw;
    width: 3.5cqw;
    height: 3.5cqw;
    animation-delay: calc(var(--d) * -0.3);
  }
  @keyframes glint {
    0%,
    100% {
      transform: scale(0.65) rotate(0deg);
    }
    50% {
      transform: scale(1.12) rotate(90deg);
    }
  }
`

export function Scene() {
  return (
    <h2>
      Motion
      <b />
      <b />
    </h2>
  )
}

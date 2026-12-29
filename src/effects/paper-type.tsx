export const css = /* css */ `
  .view {
    background: #e6e9f1;
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  h2 {
    display: flex;
    gap: 1cqw;
    perspective: 65cqw;
  }
  span {
    letter-spacing: 0;
    width: 14cqw;
    text-align: center;
    border-radius: 1.6cqw;
    background: linear-gradient(#303548 49%, #060914 49% 51%, #191c2c 51%);
    box-shadow: 0 1.3cqw 0 #0a0d18;
    color: white;
    animation: flap var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.06);
  }
  span:nth-child(3) {
    width: 6cqw;
    background: none;
    box-shadow: none;
    color: var(--ink);
  }
  @keyframes flap {
    0%,
    26%,
    100% {
      transform: none;
    }
    10% {
      transform: rotateX(90deg);
    }
    10.1% {
      transform: rotateX(-90deg);
    }
    19% {
      transform: rotateX(11deg);
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from('12:45').map((letter, i) => (
        <span style={'--i:' + i}>{letter}</span>
      ))}
    </h2>
  )
}

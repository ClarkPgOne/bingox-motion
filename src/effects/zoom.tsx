export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  b {
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    font-size: 10cqw;
    color: white;
    letter-spacing: -0.6cqw;
    background:
      radial-gradient(circle at 66% 12%, #ffeaab, transparent 45%),
      linear-gradient(36deg, var(--ink), #ffa978);
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0% {
      transform: scale(0.38);
      border-radius: 10cqw;
    }
    84%,
    100% {
      transform: scale(1.05);
    }
  }
`

export function Scene() {
  return <b>Zoom in</b>
}

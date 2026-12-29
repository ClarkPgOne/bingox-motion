export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    display: grid;
    place-items: center;
    position: relative;
    width: 24cqw;
    height: 24cqw;
  }
  i,
  b {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  i {
    width: 14cqw;
    height: 14cqw;
    border-radius: 50%;
    animation: part var(--d) var(--ease) infinite;
  }
  i + i {
    animation-name: join;
  }
  b {
    width: 22cqw;
    height: 9cqw;
    animation: bridge var(--d) var(--ease) infinite;
    mask:
      radial-gradient(ellipse 52% 60% at 50% -17%, transparent 99%, #000) intersect,
      radial-gradient(ellipse 52% 60% at 50% 117%, transparent 99%, #000);
  }
  @keyframes part {
    50% {
      translate: -15cqw;
      scale: 0.79;
    }
  }
  @keyframes join {
    50% {
      translate: 15cqw;
      scale: 0.79;
    }
  }
  @keyframes bridge {
    0%,
    100% {
      scale: 0.4 1;
    }
    32%,
    68% {
      scale: 1 0.57;
    }
    40%,
    60% {
      scale: 1 0;
    }
  }
`

export function Scene() {
  return (
    <div>
      <i />
      <i />
      <b />
    </div>
  )
}

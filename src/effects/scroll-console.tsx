export const css = /* css */ `
  .view {
    background: radial-gradient(at 90% 0%, var(--ink), #101436 70%);
  }
  .console {
    width: 68cqw;
    background: linear-gradient(122deg, #ffffff21, #ffffff08);
    border: 1px solid #ffffff40;
    border-radius: 4cqw;
    display: grid;
    gap: 2cqw;
    padding: 5cqw;
    box-shadow: 0 4cqw 11cqw #04042b77;
    animation: tilt var(--d) var(--ease) infinite alternate;
  }
  .console i {
    display: block;
    width: 100%;
    height: 2cqw;
    background: linear-gradient(90deg, var(--ink), #49cbff);
    border-radius: 2cqw;
    transform-origin: left;
    animation: progress var(--d) var(--ease) infinite alternate;
  }
  .console i:nth-child(4) {
    width: 75%;
  }
  .console i:last-child {
    width: 49%;
  }
  .console span {
    font-size: 3cqw;
    color: #aabfff;
  }
  .console b {
    font-size: 6cqw;
    letter-spacing: 0.14em;
  }
  @keyframes tilt {
    from {
      transform: perspective(65cqw) rotateX(52deg) rotateZ(-18deg) scale(0.88);
    }
    to {
      transform: none;
    }
  }
  @keyframes progress {
    0% {
      transform: scaleX(0.12);
    }
    100% {
      transform: scaleX(1);
    }
  }
`
export function Scene() {
  return (
    <div class="console">
      <b>BUILD</b>
      <span>BingoX · 07</span>
      <i />
      <i />
      <i />
    </div>
  )
}

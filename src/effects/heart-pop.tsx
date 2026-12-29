export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  .pill {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
    min-width: 38cqw;
    height: 14cqw;
    padding: 0 6cqw;
    border-radius: 4cqw;
    font-size: 4.7cqw;
    font-weight: 550;
    background: var(--ink);
    color: #fff;
    isolation: isolate;
    box-shadow: 0 1.4cqw 3.2cqw color-mix(in srgb, var(--ink) 22%, transparent);
  }
  .pill {
    min-width: 0;
    width: 18cqw;
    height: 18cqw;
    background: white;
    border-radius: 50%;
  }
  b {
    font: 11cqw Arial;
    color: var(--ink);
    animation: go var(--d) var(--ease) infinite;
  }
  i {
    position: absolute;
    width: 1.7cqw;
    aspect-ratio: 1;
    background: var(--ink);
    border-radius: 80%;
    animation: splash var(--d) var(--ease) infinite;
  }
  @keyframes go {
    12% {
      transform: scale(0.68);
    }
    27% {
      transform: scale(1.4);
    }
    38% {
      transform: scale(0.93);
    }
  }
  @keyframes splash {
    0%,
    22% {
      transform: rotate(calc(var(--i) * 40deg)) translateY(0) scale(0);
    }
    34% {
      transform: rotate(calc(var(--i) * 40deg)) translateY(-12cqw);
    }
    60%,
    100% {
      transform: rotate(calc(var(--i) * 40deg)) translateY(-19cqw) scale(0);
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      <b>♥</b>
      {Array.from({ length: 9 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}

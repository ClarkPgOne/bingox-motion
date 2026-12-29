export const css = /* css */ `
  .view {
    background: radial-gradient(
      ellipse at 50% 0%,
      color-mix(in srgb, var(--ink) 24%, #11122d),
      #06071c 85%
    );
  }
  .spinner {
    height: 32cqw;
    width: 44cqw;
    display: grid;
    place-items: center;
    position: relative;
    filter: drop-shadow(0 0 2.2cqw color-mix(in srgb, var(--ink) 55%, transparent));
    animation: turn var(--d) var(--ease) infinite;
  }
  .spinner i {
    position: absolute;
    display: block;
    background: linear-gradient(150deg, var(--ink), #ee66fa);
    width: 4.5cqw;
    height: 4.5cqw;
    border-radius: 1cqw;
    box-shadow:
      inset 0.9cqw 0.8cqw #fff5,
      inset -0.8cqw -0.9cqw #18043944;
    transform: rotate(var(--angle)) translateY(-11cqw);
    animation: beat calc(var(--d) / 2) var(--ease) infinite;
    animation-delay: calc(var(--offset) * var(--d) / 2);
  }
  @keyframes beat {
    0%,
    100% {
      scale: 1.36;
      opacity: 0.38;
    }
    50% {
      scale: 1;
      opacity: 1;
    }
  }
  @keyframes turn {
    50% {
      scale: -1 1;
    }
  }
`
export function Scene() {
  return (
    <div class="spinner" role="status" aria-label="Loading">
      <i style="--n:0;--row:0;--col:0;--angle:0deg;--dx:-4.8cqw;--offset:-1.0000" />
      <i style="--n:1;--row:0;--col:1;--angle:45deg;--dx:-3.2cqw;--offset:-0.1250" />
      <i style="--n:2;--row:0;--col:2;--angle:90deg;--dx:-1.6cqw;--offset:-0.7500" />
      <i style="--n:3;--row:0;--col:3;--angle:135deg;--dx:0.0cqw;--offset:-0.3750" />
      <i style="--n:4;--row:1;--col:0;--angle:180deg;--dx:1.6cqw;--offset:-0.5000" />
      <i style="--n:5;--row:1;--col:1;--angle:225deg;--dx:3.2cqw;--offset:-0.6250" />
      <i style="--n:6;--row:1;--col:2;--angle:270deg;--dx:4.8cqw;--offset:-0.2500" />
      <i style="--n:7;--row:1;--col:3;--angle:315deg;--dx:-4.8cqw;--offset:-0.8750" />
    </div>
  )
}

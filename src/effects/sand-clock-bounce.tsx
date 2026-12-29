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
    background: linear-gradient(150deg, var(--ink), #ffc346);
    width: 2.4cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    animation: beat calc(var(--d) / 2) var(--ease) infinite;
    animation-delay: calc(var(--offset) * var(--d) / 2);
  }
  @keyframes beat {
    0%,
    100% {
      transform: translate(var(--dx), -12cqw);
      opacity: 0.1;
    }
    50% {
      opacity: 1;
      transform: translate(0, 0);
    }
    90% {
      transform: translate(var(--dx), 12cqw);
      opacity: 0;
    }
  }
  @keyframes turn {
    50% {
      translate: 0 -2.5cqw;
    }
  }
`
export function Scene() {
  return (
    <div class="spinner" role="status" aria-label="Loading">
      <i style="--n:0;--row:0;--col:0;--angle:0deg;--dx:-4.8cqw;--offset:-0.8500" />
      <i style="--n:1;--row:0;--col:1;--angle:25.71deg;--dx:-3.2cqw;--offset:-0.7286" />
      <i style="--n:2;--row:0;--col:2;--angle:51.43deg;--dx:-1.6cqw;--offset:-0.6071" />
      <i style="--n:3;--row:0;--col:3;--angle:77.14deg;--dx:0.0cqw;--offset:-0.4857" />
      <i style="--n:4;--row:1;--col:0;--angle:102.86deg;--dx:1.6cqw;--offset:-0.3643" />
      <i style="--n:5;--row:1;--col:1;--angle:128.57deg;--dx:3.2cqw;--offset:-0.2429" />
      <i style="--n:6;--row:1;--col:2;--angle:154.29deg;--dx:4.8cqw;--offset:-0.1214" />
      <i style="--n:7;--row:1;--col:3;--angle:180deg;--dx:-4.8cqw;--offset:0.0000" />
      <i style="--n:8;--row:2;--col:0;--angle:205.71deg;--dx:-3.2cqw;--offset:-0.1214" />
      <i style="--n:9;--row:2;--col:1;--angle:231.43deg;--dx:-1.6cqw;--offset:-0.2429" />
      <i style="--n:10;--row:2;--col:2;--angle:257.14deg;--dx:0.0cqw;--offset:-0.3643" />
      <i style="--n:11;--row:2;--col:3;--angle:282.86deg;--dx:1.6cqw;--offset:-0.4857" />
      <i style="--n:12;--row:3;--col:0;--angle:308.57deg;--dx:3.2cqw;--offset:-0.6071" />
      <i style="--n:13;--row:3;--col:1;--angle:334.29deg;--dx:4.8cqw;--offset:-0.7286" />
    </div>
  )
}

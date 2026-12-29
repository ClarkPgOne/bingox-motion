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
    animation: turn var(--d) linear infinite;
  }
  .spinner i {
    position: absolute;
    display: block;
    background: linear-gradient(150deg, var(--ink), #ee66fa);
    width: 2.6cqw;
    height: 2.6cqw;
    translate: calc((var(--n) - 9) * 2.4cqw);
    border-radius: 50%;
    animation: beat calc(var(--d) / 2) var(--ease) infinite;
    animation-delay: calc(var(--offset) * var(--d) / 2);
  }
  @keyframes beat {
    0%,
    100% {
      transform: translateY(-8cqw);
    }
    50% {
      transform: translateY(8cqw);
    }
  }
  @keyframes turn {
    50% {
      scale: 1 1.15;
    }
  }
`
export function Scene() {
  return (
    <div class="spinner" role="status" aria-label="Loading">
      <i style="--n:0;--row:0;--col:0;--angle:0deg;--dx:-4.8cqw;--offset:0.0000" />
      <i style="--n:1;--row:0;--col:1;--angle:18.95deg;--dx:-3.2cqw;--offset:-0.0526" />
      <i style="--n:2;--row:0;--col:2;--angle:37.89deg;--dx:-1.6cqw;--offset:-0.1053" />
      <i style="--n:3;--row:0;--col:3;--angle:56.84deg;--dx:0.0cqw;--offset:-0.1579" />
      <i style="--n:4;--row:1;--col:0;--angle:75.79deg;--dx:1.6cqw;--offset:-0.2105" />
      <i style="--n:5;--row:1;--col:1;--angle:94.74deg;--dx:3.2cqw;--offset:-0.2632" />
      <i style="--n:6;--row:1;--col:2;--angle:113.68deg;--dx:4.8cqw;--offset:-0.3158" />
      <i style="--n:7;--row:1;--col:3;--angle:132.63deg;--dx:-4.8cqw;--offset:-0.3684" />
      <i style="--n:8;--row:2;--col:0;--angle:151.58deg;--dx:-3.2cqw;--offset:-0.4211" />
      <i style="--n:9;--row:2;--col:1;--angle:170.53deg;--dx:-1.6cqw;--offset:-0.4737" />
      <i style="--n:10;--row:2;--col:2;--angle:189.47deg;--dx:0.0cqw;--offset:-0.5263" />
      <i style="--n:11;--row:2;--col:3;--angle:208.42deg;--dx:1.6cqw;--offset:-0.5789" />
      <i style="--n:12;--row:3;--col:0;--angle:227.37deg;--dx:3.2cqw;--offset:-0.6316" />
      <i style="--n:13;--row:3;--col:1;--angle:246.32deg;--dx:4.8cqw;--offset:-0.6842" />
      <i style="--n:14;--row:3;--col:2;--angle:265.26deg;--dx:-4.8cqw;--offset:-0.7368" />
      <i style="--n:15;--row:3;--col:3;--angle:284.21deg;--dx:-3.2cqw;--offset:-0.7895" />
      <i style="--n:16;--row:4;--col:0;--angle:303.16deg;--dx:-1.6cqw;--offset:-0.8421" />
      <i style="--n:17;--row:4;--col:1;--angle:322.11deg;--dx:0.0cqw;--offset:-0.8947" />
      <i style="--n:18;--row:4;--col:2;--angle:341.05deg;--dx:1.6cqw;--offset:-0.9474" />
    </div>
  )
}

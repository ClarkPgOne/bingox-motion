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
    background: linear-gradient(150deg, var(--ink), #3988ff);
    width: 7cqw;
    height: 14cqw;
    border-radius: 90% 2% 90% 15%;
    transform: rotate(var(--angle)) translateY(-7cqw) rotate(17deg);
    animation: beat calc(var(--d) / 2) var(--ease) infinite;
    animation-delay: calc(var(--offset) * var(--d) / 2);
  }
  @keyframes beat {
    0%,
    100% {
      rotate: 90deg;
      scale: 0.6;
    }
    50% {
      scale: 1;
      rotate: 0deg;
      opacity: 1;
    }
  }
  @keyframes turn {
    50% {
      scale: 1.25;
      rotate: 90deg;
    }
  }
`
export function Scene() {
  return (
    <div class="spinner" role="status" aria-label="Loading">
      <i style="--n:0;--row:0;--col:0;--angle:0deg;--dx:-4.8cqw;--offset:0.0000" />
      <i style="--n:1;--row:0;--col:1;--angle:40deg;--dx:-3.2cqw;--offset:-0.3333" />
      <i style="--n:2;--row:0;--col:2;--angle:80deg;--dx:-1.6cqw;--offset:-0.6667" />
      <i style="--n:3;--row:0;--col:3;--angle:120deg;--dx:0.0cqw;--offset:0.0000" />
      <i style="--n:4;--row:1;--col:0;--angle:160deg;--dx:1.6cqw;--offset:-0.3333" />
      <i style="--n:5;--row:1;--col:1;--angle:200deg;--dx:3.2cqw;--offset:-0.6667" />
      <i style="--n:6;--row:1;--col:2;--angle:240deg;--dx:4.8cqw;--offset:0.0000" />
      <i style="--n:7;--row:1;--col:3;--angle:280deg;--dx:-4.8cqw;--offset:-0.3333" />
      <i style="--n:8;--row:2;--col:0;--angle:320deg;--dx:-3.2cqw;--offset:-0.6667" />
    </div>
  )
}

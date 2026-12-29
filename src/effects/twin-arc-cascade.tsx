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
    background: linear-gradient(150deg, var(--ink), #38d8ff);
    width: calc(12cqw + var(--n) * 5cqw);
    aspect-ratio: 1;
    border-radius: 50%;
    border: 0.92cqw solid transparent;
    border-top-color: var(--ink);
    border-bottom-color: #38d8ff;
    background: none;
    transform: rotate(var(--angle));
    animation: beat calc(var(--d) / 2) var(--ease) infinite;
    animation-delay: calc(var(--offset) * var(--d) / 2);
  }
  @keyframes beat {
    0%,
    100% {
      rotate: 150deg;
    }
    50% {
      scale: 1;
      rotate: 0deg;
      opacity: 1;
    }
  }
  @keyframes turn {
    to {
      rotate: -360deg;
    }
  }
`
export function Scene() {
  return (
    <div class="spinner" role="status" aria-label="Loading">
      <i style="--n:0;--row:0;--col:0;--angle:0deg;--dx:-4.8cqw;--offset:0.0000" />
      <i style="--n:1;--row:0;--col:1;--angle:90deg;--dx:-3.2cqw;--offset:-1.0000" />
      <i style="--n:2;--row:0;--col:2;--angle:180deg;--dx:-1.6cqw;--offset:-2.0000" />
      <i style="--n:3;--row:0;--col:3;--angle:270deg;--dx:0.0cqw;--offset:-3.0000" />
    </div>
  )
}

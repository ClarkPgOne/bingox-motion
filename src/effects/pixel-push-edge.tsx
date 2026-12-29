export const css = /* css */ `
  .view {
    background: radial-gradient(
      ellipse at 50% 0%,
      color-mix(in srgb, var(--ink) 24%, #11122d),
      #06071c 85%
    );
  }
  .wrap {
    animation: action var(--d) var(--ease) infinite;
  }
  .key {
    position: relative;
    isolation: isolate;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    width: 45cqw;
    height: 14cqw;
    border: none;
    border-radius: 16cqw;
    font: bold 4.6cqw Arial;
    white-space: nowrap;
    cursor: pointer;
    color: white;
    background: #151935;
    box-shadow: 0 0 0 0.4cqw color-mix(in srgb, var(--ink), #212244);
  }
  .key span {
    z-index: 1;
  }
  .key:active {
    scale: 0.91;
  }
  .key:hover {
    filter: brightness(1.15);
  }
  .key:focus-visible {
    outline: 2px solid white;
    outline-offset: 5px;
  }
  @keyframes action {
    28%,
    71% {
      transform: none;
    }
    48% {
      filter: drop-shadow(0 0 4cqw var(--ink));
      scale: 1.08;
    }
  }

  .key {
    background: #151538;
    border-radius: 0;
    box-shadow:
      0 1.5cqw var(--ink),
      0 0 0 0.6cqw var(--ink);
  }
  .key i {
    position: absolute;
    top: 1cqw;
    width: 2cqw;
    height: 1.2cqw;
    background: var(--ink);
    left: calc(2cqw + var(--n) * 3cqw);
    animation: pix calc(var(--d) / 2) ease-in-out infinite;
    animation-delay: calc(var(--d) * 0.035 * var(--n));
  }
  @keyframes pix {
    50% {
      opacity: 0.1;
      translate: 0 10.5cqw;
    }
  }
`
export function Scene() {
  return (
    <div class="wrap">
      <button type="button" class="key">
        <i style="--n:0" />
        <i style="--n:1" />
        <i style="--n:2" />
        <i style="--n:3" />
        <i style="--n:4" />
        <i style="--n:5" />
        <i style="--n:6" />
        <i style="--n:7" />
        <i style="--n:8" />
        <i style="--n:9" />
        <i style="--n:10" />
        <i style="--n:11" />
        <i style="--n:12" />
        <i style="--n:13" />
        <span>Start</span>
      </button>
    </div>
  )
}

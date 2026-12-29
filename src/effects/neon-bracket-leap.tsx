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
      translate: 0 -3cqw;
      rotate: -3deg;
    }
  }

  .key {
    overflow: visible;
    background: #0e1530;
    border-radius: 1.5cqw;
  }
  .key:before,
  .key:after {
    content: '';
    position: absolute;
    width: 3cqw;
    height: 100%;
    border: 0.7cqw solid var(--ink);
    filter: drop-shadow(0 0 2cqw var(--ink));
    animation: closeIn var(--d) var(--ease) infinite;
  }
  .key:before {
    left: 0;
    border-right: none;
  }
  .key:after {
    right: 0;
    border-left: none;
    scale: -1 1;
  }
  @keyframes closeIn {
    50% {
      translate: -3cqw;
      width: 7cqw;
    }
  }
`
export function Scene() {
  return (
    <div class="wrap">
      <button type="button" class="key">
        <span>Connect</span>
      </button>
    </div>
  )
}

export const css = /* css */ `
  .view {
    background: #eff0e8;
    color: var(--ink);
  }
  div {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.3cqw;
    min-width: 43cqw;
    height: 15cqw;
    padding: 0 5cqw;
    background: var(--ink);
    color: white;
    font-weight: 600;
    font-size: 4.7cqw;
    letter-spacing: -0.12cqw;
    border-radius: 4cqw;
    box-shadow: 0 2cqw 6cqw color-mix(in srgb, var(--ink) 23%, transparent);
    isolation: isolate;
    white-space: nowrap;
  }
  svg {
    width: 6cqw;
    flex: none;
  }
  b,
  i,
  em {
    position: absolute;
    display: grid;
    place-items: center;
    font-style: normal;
  }
  div {
    background: #161716;
    color: var(--ink);
    overflow: hidden;
    border-radius: 12cqw;
    width: 48cqw;
  }
  b {
    display: block;
    background: var(--ink);
    color: #161716;
    font-size: 5.5cqw;
    left: 0;
    animation: belt var(--d) linear infinite;
    rotate: -5deg;
    transform-origin: 18% 50%;
    line-height: 12cqw;
  }
  span {
    animation: off var(--d) linear infinite;
  }
  @keyframes off {
    14%,
    86% {
      opacity: 0;
    }
    0%,
    100% {
      opacity: 1;
    }
  }
  @keyframes belt {
    0%,
    100% {
      transform: translate(0, 13cqw);
    }
    18%,
    78% {
      transform: translate(-18%, 0);
    }
    78% {
      transform: translate(-43%, 0);
    }
    95%,
    100% {
      transform: translate(-50%, -15cqw);
    }
  }
`

export function Scene() {
  return (
    <div>
      <span>Explore</span>
      <b>GO ↗ GO ↗ GO ↗ GO ↗ GO ↗ GO ↗ </b>
    </div>
  )
}

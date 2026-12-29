export const css = /* css */ `
  .view {
    background: linear-gradient(120deg, #ffd0ac, #fe97c4);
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
    min-width: 21cqw;
    height: 21cqw;
    border-radius: 50%;
    animation: pulse var(--d) var(--ease) infinite;
  }
  b,
  i {
    width: 9cqw;
    height: 10cqw;
    background: white;
    animation: left var(--d) var(--ease) infinite;
  }
  b {
    animation-name: right;
  }
  @keyframes left {
    0%,
    100% {
      clip-path: polygon(10% 0, 55% 23%, 55% 77%, 10% 100%);
    }
    35%,
    68% {
      clip-path: polygon(5% 0, 38% 0, 38% 100%, 5% 100%);
    }
  }
  @keyframes right {
    0%,
    100% {
      clip-path: polygon(54% 22%, 100% 50%, 100% 50%, 54% 78%);
    }
    35%,
    68% {
      clip-path: polygon(62% 0, 95% 0, 95% 100%, 62% 100%);
    }
  }
  @keyframes pulse {
    28%,
    76% {
      scale: 0.9;
    }
    38%,
    86% {
      scale: 1.05;
    }
  }
`

export function Scene() {
  return (
    <div>
      <i />
      <b />
    </div>
  )
}

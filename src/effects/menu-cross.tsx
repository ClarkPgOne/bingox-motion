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
    width: 17cqw;
    height: 17cqw;
  }
  i {
    position: absolute;
    background: white;
    border-radius: 1cqw;
    width: 8cqw;
    height: 0.8cqw;
    animation: go var(--d) var(--ease) infinite;
  }
  i:first-child {
    --dir: 1;
  }
  i:last-child {
    --dir: -1;
  }
  i:nth-child(2) {
    animation-name: fade;
  }
  @keyframes go {
    0%,
    12%,
    90%,
    100% {
      transform: translateY(calc(2.7cqw * var(--dir)));
    }
    38%,
    65% {
      transform: rotate(calc(45deg * var(--dir)));
    }
  }
  @keyframes fade {
    35%,
    72% {
      transform: scaleX(0);
    }
  }
`

export function Scene() {
  return (
    <div class="pill">
      <i />
      <i />
      <i />
    </div>
  )
}

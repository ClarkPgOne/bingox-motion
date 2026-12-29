export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
    color: white;
    background: var(--ink);
    border-radius: 5cqw;
    min-width: 42cqw;
    height: 15cqw;
    padding: 0 5cqw;
    font:
      650 4.5cqw Arial,
      sans-serif;
    position: relative;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 24%, transparent);
  }
  svg {
    display: block;
    width: 7cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  section {
    overflow: visible;
    animation: pop var(--d) var(--ease) infinite;
  }
  i {
    background: #ffe46d;
    color: #ad5812;
    border: 0.6cqw solid #ffc126;
    border-radius: 50%;
    font-style: normal;
    text-align: center;
    line-height: 6cqw;
    width: 7cqw;
    height: 7cqw;
    left: 10cqw;
    animation: coin var(--d) var(--ease) infinite;
  }
  @keyframes pop {
    48% {
      scale: 1.09 0.86;
    }
    58% {
      scale: 0.97 1.09;
    }
    70% {
      scale: 1;
    }
  }
  @keyframes coin {
    0%,
    18% {
      translate: 4cqw -20cqw;
      opacity: 0;
    }
    28% {
      opacity: 1;
      translate: 0 -15cqw;
    }
    47% {
      translate: 0 -2cqw;
      rotate: y 360deg;
      scale: 1;
    }
    53%,
    100% {
      scale: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M20 6H4a2 2 0 0 1 0-4h14v4M2 4v15a2 2 0 0 0 2 2h16V6M22 11h-7v5h7Z" />
      </svg>
      Claim<i>¥</i>
    </section>
  )
}

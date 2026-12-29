export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    width: 45cqw;
    height: 15cqw;
    border-radius: 5cqw;
    background: var(--ink);
    color: #fff;
    position: relative;
    display: grid;
    place-items: center;
    font-weight: 650;
    font-size: 4.7cqw;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 23%, transparent);
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
  }
  svg {
    width: 6cqw;
    display: block;
  }
  section {
    width: 23cqw;
    height: 23cqw;
    border-radius: 7cqw;
    background: white;
    color: var(--ink);
  }
  svg {
    width: 17cqw;
    animation: scan var(--d) var(--ease) infinite;
  }
  b {
    background: var(--ink);
    width: 19cqw;
    height: 0.6cqw;
    box-shadow: 0 0 2cqw var(--ink);
    border-radius: 1cqw;
    animation: read var(--d) var(--ease) infinite;
  }
  @keyframes read {
    0%,
    100% {
      translate: 0 -8cqw;
      opacity: 0;
    }
    16%,
    62% {
      opacity: 1;
    }
    74% {
      translate: 0 8cqw;
      opacity: 0;
    }
  }
  @keyframes scan {
    0%,
    100% {
      color: #bcc9cd;
    }
    52%,
    80% {
      color: var(--ink);
    }
  }
`

export function Scene() {
  return (
    <section>
      <i>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M4 7Q12 -3 20 7M3 13C3 1 21 1 21 13M6 16V12C6 4 18 4 18 12V16M9 19V12a3 3 0 0 1 6 0q0 6 2 8M12 12q0 7-1 9M14 21l-1-4" />
        </svg>
      </i>
      <b />
    </section>
  )
}

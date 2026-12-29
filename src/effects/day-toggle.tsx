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
    border-radius: 12cqw;
    animation: sky var(--d) var(--ease) infinite;
  }
  b {
    width: 10cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #ffdc43;
    animation: sun var(--d) var(--ease) infinite;
  }
  i {
    width: 9cqw;
    height: 9cqw;
    border-radius: 50%;
    background: #202344;
    animation: moon var(--d) var(--ease) infinite;
  }
  section:after {
    content: '✦ · ✧';
    position: absolute;
    left: 4cqw;
    animation: stars var(--d) var(--ease) infinite;
  }
  @keyframes sky {
    42%,
    75% {
      background: #202344;
    }
  }
  @keyframes sun {
    0%,
    100% {
      translate: -13cqw;
    }
    42%,
    75% {
      translate: 13cqw;
      background: white;
    }
  }
  @keyframes moon {
    0%,
    12%,
    100% {
      translate: 29cqw -3cqw;
    }
    42%,
    75% {
      translate: 15cqw -2cqw;
    }
  }
  @keyframes stars {
    0%,
    14%,
    100% {
      opacity: 0;
      translate: 0 7cqw;
    }
    42%,
    75% {
      opacity: 1;
      translate: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      <i />
    </section>
  )
}

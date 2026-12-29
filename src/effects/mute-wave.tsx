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
    width: 20cqw;
    height: 20cqw;
    border-radius: 50%;
  }
  svg {
    width: 13cqw;
    fill: white;
    translate: -0.5cqw;
  }
  i {
    width: calc(6cqw + var(--i) * 4cqw);
    height: calc(6cqw + var(--i) * 4cqw);
    border: 0.83cqw solid white;
    border-color: transparent white transparent transparent;
    border-radius: 50%;
    animation: wave var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.035);
  }
  i:first-of-type {
    --i: 0;
  }
  i:nth-of-type(2) {
    --i: 1;
  }
  i:nth-of-type(3) {
    --i: 2;
  }
  b {
    width: 14cqw;
    height: 1cqw;
    background: white;
    box-shadow: 0 1cqw var(--ink);
    rotate: 45deg;
    animation: mute var(--d) var(--ease) infinite;
  }
  @keyframes wave {
    0%,
    24%,
    90%,
    100% {
      scale: 1;
    }
    41%,
    65% {
      scale: 0;
    }
  }
  @keyframes mute {
    0%,
    37%,
    82%,
    100% {
      scale: 0 1;
    }
    50%,
    67% {
      scale: 1;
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
        <path d="M3 9h4l6-5v16l-6-5H3Z" />
      </svg>
      <i />
      <i />
      <i />
      <b />
    </section>
  )
}

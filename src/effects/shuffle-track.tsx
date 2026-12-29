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
    width: 26cqw;
    height: 19cqw;
  }
  svg {
    width: 17cqw;
    opacity: 0.5;
  }
  i {
    width: 2.8cqw;
    height: 2.8cqw;
    background: white;
    border-radius: 50%;
    --way: 1;
    animation: flow var(--d) linear infinite;
  }
  i + i {
    --way: -1;
    background: #fff557;
  }
  @keyframes flow {
    0% {
      translate: -7cqw calc(3.3cqw * var(--way));
    }
    28% {
      translate: -3.5cqw calc(2.5cqw * var(--way));
    }
    72% {
      translate: 3.5cqw calc(-2.5cqw * var(--way));
    }
    100% {
      translate: 7cqw calc(-3.3cqw * var(--way));
    }
  }
`

export function Scene() {
  return (
    <section>
      <svg
        viewBox="0 0 100 58"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-width="6"
        fill="none"
      >
        <path d="M6 9C54 9 46 49 92 49M84 41l9 8-9 7M6 49C54 49 46 9 92 9M84 2l9 8-9 7" />
      </svg>
      <i />
      <i />
    </section>
  )
}

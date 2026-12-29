export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    display: grid;
    place-items: center;
    width: 40cqw;
    height: 33cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  svg {
    width: 29cqw;
  }
  path {
    stroke-dasharray: 151;
    animation: trace var(--d) var(--ease) infinite;
  }
  @keyframes trace {
    0% {
      stroke-dashoffset: 150;
    }
    55%,
    66% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: -150;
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
        <path d="M2 21V3h20v18H6V7h12v10h-8v-6h4" />
      </svg>
    </section>
  )
}

export const css = /* css */ `
  .view {
    background: #121c32;
    color: var(--ink);
  }
  div {
    width: 30cqw;
    height: 30cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  b,
  i {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  div {
    width: 53cqw;
  }
  svg {
    width: 100%;
    overflow: visible;
    stroke-dasharray: 83 285;
    filter: drop-shadow(0 0 1.3cqw var(--ink));
    animation: scan var(--d) linear infinite;
  }
  div:after {
    content: '';
    position: absolute;
    width: 100%;
    height: 1px;
    background: var(--ink);
    opacity: 0.3;
  }
  @keyframes scan {
    to {
      stroke-dashoffset: -368;
    }
  }
`

export function Scene() {
  return (
    <div>
      <svg
        viewBox="0 0 200 82"
        fill="none"
        stroke="currentColor"
        stroke-width="6"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d="M0 40h41l13-21 18 46L96 5l26 74 14-39h64" />
      </svg>
    </div>
  )
}

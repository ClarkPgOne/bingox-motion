export const css = /* css */ `
  .view {
    background: #f9f7ef;
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  h2 {
    font-size: 20cqw;
    color: #26262a;
  }
  svg {
    width: 69cqw;
    position: absolute;
    top: 50%;
    left: 50%;
    translate: -50% -50%;
    fill: none;
    stroke: var(--ink);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-dasharray: 1;
    animation: note var(--d) var(--ease) infinite;
  }
  @keyframes note {
    0%,
    12% {
      stroke-dashoffset: 1;
    }
    57%,
    84% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: -1;
    }
  }
`

export function Scene() {
  return (
    <h2>
      Idea
      <svg viewBox="0 0 200 100">
        <path
          d="M159 12C72 -2 -5 34 13 65S189 92 189 43 Q190 9 78 16 M40 90 152 81 65 97"
          pathLength="1"
        />
      </svg>
    </h2>
  )
}

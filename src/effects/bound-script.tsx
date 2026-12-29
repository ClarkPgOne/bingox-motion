export const css = /* css */ `
  .view {
    background: #fffbf1;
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
  svg {
    display: block;
    width: 82cqw;
    stroke: var(--ink);
    stroke-width: 4.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1;
    animation: pen var(--d) var(--ease) infinite;
  }
  @keyframes pen {
    0% {
      stroke-dashoffset: 1;
      opacity: 1;
    }
    65%,
    87% {
      stroke-dashoffset: 0;
      opacity: 1;
    }
    97%,
    100% {
      stroke-dashoffset: 0;
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <h2>
      <svg viewBox="0 0 300 120" fill="none">
        <path
          pathLength="1"
          d="M18 80 Q93 8 86 25 Q63 92 62 90 Q69 62 118 18 Q95 78 123 68 Q147 58 139 49 Q118 55 125 68 Q139 87 177 21 Q142 88 176 64 L195 45 Q177 89 208 68 Q242 37 215 50 Q197 63 210 72 Q231 77 253 45 L242 70 Q276 25 266 60 Q261 80 285 56 M146 45 202 37 M205 29 200 35 M43 106 Q120 78 273 85"
        />
      </svg>
    </h2>
  )
}

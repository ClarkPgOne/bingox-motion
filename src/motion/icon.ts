// The player scales a 32px SVG between 0.5x and 1.5x, independently of its 24-unit viewBox.
export const iconSize = 32
export const iconBase = /* css */ `
  .view {
    --paper: var(--bg, white);
    --wash: color-mix(in srgb, var(--ink) 16%, var(--paper));
    --beat: var(--d) var(--ease) infinite both;
    background: linear-gradient(145deg, color-mix(in srgb, var(--ink) 5%, var(--paper)), var(--wash));
  }
  .art { transform: none !important }
  .tracer {
    fill: none;
    stroke: color-mix(in srgb, var(--ink) 48%, var(--paper));
    stroke-width: 1.95;
  }
  .art::before, .stage {
    grid-area: 1/1;
    font-size: calc(min(${iconSize}px, 30cqh) * var(--size));
    width: 1em;
    height: 1em;
  }
  .art::before {
    content: '';
    width: 1.85em;
    height: 1.85em;
    background: var(--paper);
    border-radius: .54em;
    box-shadow: 0 .22em .5em color-mix(in srgb, var(--ink) 12%, transparent),
                0 .04em .09em #18264d14, inset 0 0 0 .025em #ffffff44;
  }
  .stage {
    position: relative;
    overflow: visible;
    color: var(--ink);
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 1.75;
  }
  /* A perimeter can follow the details in the SVG, so its tint must let those strokes through. */
  .wash { fill: color-mix(in srgb, currentColor 16%, transparent) }
  .solid { fill: currentColor; stroke: none }
  .paper { fill: var(--paper) }
`

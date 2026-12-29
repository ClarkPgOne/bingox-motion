import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .blade { transform-origin:12px 20px; animation:clearGlass var(--beat) }
  .rain1 { animation:sweepLeft var(--beat) }
  .rain2 { animation:sweepCenter var(--beat) }
  .rain3 { animation:sweepRight var(--beat) }
  @keyframes clearGlass {
    0%,10%,86%,100% { transform:rotate(-40deg) }
    48%,52% { transform:rotate(40deg) }
  }
  @keyframes sweepLeft {
    0%,17%,96%,100% { opacity:1; transform:none }
    21%,86% { opacity:0; transform:translate(-1px,1.5px) }
  }
  @keyframes sweepCenter {
    0%,27%,90%,100% { opacity:1; transform:none }
    31%,77% { opacity:0; transform:translate(1px,-1px) }
  }
  @keyframes sweepRight {
    0%,34%,82%,100% { opacity:1; transform:none }
    38%,67% { opacity:0; transform:translate(1.4px,.7px) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="wash" d="M2 6q10-5 20 0l-3 12q-7-2.4-14 0Z" />
      <g class="solid">
        <circle class="rain1" cx="7.5" cy="10.2" r="1.35" />
        <circle class="rain2" cx="12" cy="7.1" r="1.24" />
        <circle class="rain3" cx="16.9" cy="9.5" r="1.5" />
      </g>
      <g class="blade">
        <path d="M12 20V7.1" stroke-width="1.5" />
        <path d="M12 6.5v6.7" stroke-width="2.7" />
      </g>
      <circle class="solid" cx="12" cy="20" r="1.77" />
    </svg>
  )
}

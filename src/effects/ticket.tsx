export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div.ticket {
    display: flex;
    filter: drop-shadow(0 3cqw 3cqw #55205426);
  }
  b,
  i {
    display: grid;
    place-items: center;
    width: 43cqw;
    height: 26cqw;
    background: white;
    border-radius: 3cqw;
    font-size: 9cqw;
  }
  i {
    border-left: 0.45cqw dashed var(--ink);
    width: 16cqw;
    color: white;
    background: repeating-linear-gradient(to right, #fff 0 1cqw, var(--ink) 1cqw 1.55cqw);
    border: 2cqw solid white;
    transform-origin: bottom left;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0%,
    15%,
    100% {
      transform: none;
    }
    40% {
      transform: rotate(19deg);
    }
    60%,
    75% {
      transform: translate(6cqw, 8cqw) rotate(13deg);
    }
  }
`

export function Scene() {
  return (
    <div class="ticket">
      <b>25%</b>
      <i />
    </div>
  )
}

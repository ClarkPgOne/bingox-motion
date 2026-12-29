export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: absolute;
    inset: 0;
    overflow: hidden;
    display: grid;
    place-items: center;
  }
  b {
    position: absolute;
    font-size: 14cqw;
    letter-spacing: -1cqw;
    color: transparent;
    -webkit-text-stroke: 0.3cqw var(--ink);
  }
  div.split {
    position: absolute;
    inset: 0;
    display: grid;
    align-items: center;
    overflow: hidden;
    background: var(--ink);
    border-right: 0.65cqw solid #fff;
    color: white;
    animation: reveal var(--d) var(--ease) infinite;
  }
  div.split b {
    width: 100cqw;
    text-align: center;
    white-space: nowrap;
    color: white;
    -webkit-text-stroke: 0;
  }
  .view[data-over] .split {
    animation: none;
    width: calc(50% + var(--x) * 50%);
  }
  @keyframes reveal {
    0%,
    100% {
      width: 26%;
    }
    50% {
      width: 74%;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Motion</b>
      <div class="split">
        <b>Motion</b>
      </div>
    </section>
  )
}

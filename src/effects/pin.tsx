export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  article {
    position: absolute;
    inset: 9% 18%;
    background: white;
    box-shadow: 0 2cqw 6cqw #162e460e;
    border-radius: 2.6cqw;
    overflow: hidden;
  }
  section {
    position: absolute;
    left: 12%;
    right: 12%;
    height: 200%;
    background: repeating-linear-gradient(transparent 0 4cqw, #e1e7f0 4cqw 6cqw);
    animation: scroll var(--d) var(--ease) infinite;
  }
  @keyframes scroll {
    from {
      transform: none;
    }
    to {
      transform: translateY(-50%);
    }
  }
  b {
    position: absolute;
    left: 0;
    width: 100%;
    background: var(--ink);
    color: white;
    line-height: 10cqw;
    font-size: 4cqw;
    padding-left: 5cqw;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0% {
      top: 50%;
    }
    36%,
    100% {
      top: 0;
      box-shadow: 0 2cqw 4cqw #15326022;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section />
      <b>Chapter 01</b>
    </article>
  )
}

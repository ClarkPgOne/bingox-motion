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
  i {
    position: absolute;
    top: 0;
    left: 0;
    background: var(--ink);
    height: 1.4cqw;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section />
      <i />
    </article>
  )
}

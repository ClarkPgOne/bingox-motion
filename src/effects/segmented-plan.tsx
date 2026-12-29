export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    border-radius: 4cqw;
    background: white;
    width: 60cqw;
    height: 36cqw;
    box-shadow: 0 3cqw 8cqw #1324491c;
    color: #232942;
    overflow: hidden;
    padding: 5cqw;
    font-size: 4cqw;
  }
  b {
    display: block;
  }
  i {
    display: block;
    font-style: normal;
  }
  svg {
    display: block;
    width: 100%;
  }
  small {
    font-size: 3cqw;
    font-weight: 500;
    color: #7b8498;
  }
  article {
    height: 41cqw;
    text-align: center;
  }
  section {
    position: relative;
    background: #eef1f8;
    border-radius: 5cqw;
    font-size: 4cqw;
    line-height: 10cqw;
    isolation: isolate;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  section em {
    font-style: normal;
  }
  i {
    inset: 0.8cqw 50% 0.8cqw 0.8cqw;
    position: absolute;
    background: white;
    border-radius: 5cqw;
    box-shadow: 0 0.5cqw 2cqw #122d4c21;
    z-index: -1;
    animation: pick var(--d) var(--ease) infinite;
  }
  b {
    font-size: 10cqw;
    margin-top: 5cqw;
    line-height: 13cqw;
    height: 13cqw;
    color: var(--ink);
    overflow: hidden;
  }
  span {
    display: block;
    animation: price var(--d) var(--ease) infinite;
  }
  @keyframes pick {
    35%,
    75% {
      translate: 100%;
    }
  }
  @keyframes price {
    36%,
    76% {
      translate: 0 -50%;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section>
        <i />
        <em>Month</em>
        <em>Year</em>
      </section>
      <b>
        <span>
          ¥ 28
          <br />¥ 268
        </span>
      </b>
    </article>
  )
}

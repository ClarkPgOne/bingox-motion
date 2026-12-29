export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    overflow: hidden;
    width: 76cqw;
    height: 43cqw;
    border-radius: 3cqw;
    background: #fff;
    box-shadow: 0 2cqw 4cqw #17358914;
    color: #1c2539;
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
  }
  section {
    position: absolute;
    inset: 0;
    background: linear-gradient(#e4edff 59%, transparent 59%);
    animation: push var(--d) linear infinite;
  }
  i {
    width: 17cqw;
    height: 14cqw;
    top: 8cqw;
    left: 29cqw;
    background: var(--ink);
    border-radius: 2cqw;
  }
  i:before {
    content: '';
    position: absolute;
    top: -5cqw;
    left: 4cqw;
    width: 7cqw;
    height: 8cqw;
    border: 1cqw solid var(--ink);
    border-radius: 5cqw;
  }
  b,
  span {
    top: 27cqw;
    font-size: 4cqw;
    left: 5cqw;
  }
  span {
    top: 33cqw;
    color: var(--ink);
  }
  em {
    right: 4cqw;
    bottom: 4cqw;
    padding: 2.4cqw 4cqw;
    font-size: 3cqw;
    background: var(--ink);
    color: white;
    border-radius: 8cqw;
    text-align: center;
    width: 29cqw;
    animation: dock var(--d) linear infinite;
  }
  @keyframes push {
    to {
      translate: 0 -19cqw;
    }
  }
  @keyframes dock {
    36% {
      width: 29cqw;
    }
    75%,
    100% {
      width: 68cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section>
        <i />
        <b>Studio Bag</b>
        <span>¥ 399</span>
      </section>
      <em>Add to bag</em>
    </article>
  )
}

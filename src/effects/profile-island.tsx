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
    display: flex;
    align-items: center;
    height: 22cqw;
    width: 22cqw;
    border-radius: 15cqw;
    padding: 2.6cqw;
    white-space: nowrap;
    animation: expand var(--d) var(--ease) infinite;
  }
  i {
    flex: none;
    width: 16.8cqw;
    height: 16.8cqw;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: linear-gradient(140deg, #85ecff, var(--ink));
    color: white;
    font-size: 8cqw;
    font-weight: 700;
  }
  section {
    margin: 0 6cqw 0 3cqw;
  }
  b {
    font-size: 4.6cqw;
  }
  em {
    font-style: normal;
    flex: none;
    width: 9cqw;
    height: 9cqw;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--ink);
    color: white;
    font-size: 6cqw;
  }
  @keyframes expand {
    34%,
    76% {
      width: 66cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i>M</i>
      <section>
        <b>Mira Chen</b>
        <small>Illustrator</small>
      </section>
      <em>+</em>
    </article>
  )
}

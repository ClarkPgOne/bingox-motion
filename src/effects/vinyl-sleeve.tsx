export const css = /* css */ `
  .view {
    background: #f9e3cc;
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
    width: 38cqw;
    height: 38cqw;
    padding: 0;
    overflow: visible;
    border-radius: 0.6cqw;
    animation: sleeve var(--d) var(--ease) infinite;
  }
  i,
  section {
    position: absolute;
    inset: 0;
  }
  i {
    border-radius: 100%;
    background:
      radial-gradient(circle, #fff 0 3%, #ffcf69 3% 29%, transparent 30%),
      repeating-radial-gradient(circle, #101018 0 1cqw, #39353f 1cqw 1.2cqw);
    animation: spin var(--d) var(--ease) infinite;
  }
  i:before {
    content: '';
    position: absolute;
    bottom: 39%;
    left: 46%;
    width: 3cqw;
    height: 0.8cqw;
    background: #262242;
  }
  section {
    background: radial-gradient(circle at 74% 80%, #1e1526 21%, var(--ink) 21.5%);
    padding: 4cqw;
    color: white;
    font-size: 3cqw;
  }
  b {
    font-size: 10cqw;
    letter-spacing: -0.7cqw;
    margin-top: 2cqw;
  }
  @keyframes sleeve {
    45%,
    75% {
      translate: -12cqw 0;
    }
  }
  @keyframes spin {
    0%,
    100% {
      translate: 0;
      rotate: 0deg;
    }
    45%,
    75% {
      translate: 24cqw 0;
      rotate: 360deg;
    }
    100% {
      rotate: 720deg;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i />
      <section>
        Side A<b>JAZZ</b>
      </section>
    </article>
  )
}

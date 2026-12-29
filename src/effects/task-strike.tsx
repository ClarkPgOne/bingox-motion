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
    height: 17cqw;
    display: flex;
    gap: 3cqw;
    align-items: center;
  }
  i {
    aspect-ratio: 1;
    width: 7cqw;
    color: white;
    border-radius: 1.8cqw;
    border: 0.45cqw solid var(--ink);
    font-weight: bold;
    display: grid;
    place-items: center;
    animation: check var(--d) var(--ease) infinite;
  }
  b {
    position: relative;
    font-size: 4.7cqw;
    animation: fade var(--d) var(--ease) infinite;
  }
  b:after {
    content: '';
    inset: 48% -3%;
    background: currentColor;
    position: absolute;
    height: 0.55cqw;
    transform-origin: left;
    animation: done var(--d) var(--ease) infinite;
  }
  @keyframes check {
    28%,
    73% {
      background: var(--ink);
    }
    24% {
      scale: 1.25;
    }
  }
  @keyframes fade {
    46%,
    75% {
      opacity: 0.52;
    }
  }
  @keyframes done {
    0%,
    25%,
    92%,
    100% {
      scale: 0 1;
    }
    46%,
    75% {
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i>✓</i>
      <b>Review design</b>
    </article>
  )
}

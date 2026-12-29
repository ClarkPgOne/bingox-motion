export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    width: 30cqw;
    height: 30cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  b,
  i {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  b {
    height: 1.4cqw;
    width: 27cqw;
    rotate: 14deg;
    translate: -3cqw -3cqw;
    border-radius: 1cqw;
    background: #54415f;
  }
  b + b {
    rotate: -14deg;
    translate: 5cqw 10cqw;
  }
  i {
    height: 6cqw;
    width: 6cqw;
    border-radius: 50%;
    animation: roll var(--d) var(--ease) infinite;
  }
  @keyframes roll {
    0% {
      translate: -15cqw -17cqw;
      scale: 0;
    }
    11% {
      translate: -14cqw -9cqw;
      scale: 1;
    }
    41% {
      translate: 12cqw -3cqw;
    }
    52% {
      translate: 14cqw 4cqw;
    }
    90% {
      translate: -10cqw 10cqw;
      scale: 1;
    }
    100% {
      translate: -15cqw 16cqw;
      scale: 0;
    }
  }
`

export function Scene() {
  return (
    <div>
      <b />
      <b />
      <i />
    </div>
  )
}

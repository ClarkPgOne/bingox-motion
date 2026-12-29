export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    width: 71cqw;
    height: 45cqw;
    border-radius: 3cqw;
    background: white;
    overflow: hidden;
    box-shadow: 0 2cqw 6cqw #1b28451a;
    color: #1c2640;
  }
  b,
  i,
  em {
    display: block;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  b {
    font-size: 5cqw;
  }
  b {
    position: absolute;
    left: 5cqw;
    top: 3cqw;
    color: var(--ink);
    font-size: 9cqw;
    letter-spacing: -0.5cqw;
    transform-origin: top left;
    animation: collapse var(--d) linear infinite;
  }
  i {
    position: absolute;
    right: 5cqw;
    top: 4cqw;
    width: 5cqw;
    height: 0.7cqw;
    box-shadow: 0 1.6cqw var(--ink);
  }
  article {
    position: absolute;
    inset: 10cqw 5cqw 0;
    background:
      linear-gradient(128deg, #c0d6ff, var(--ink) 74%, #98cfff) 0 0/100% 18cqw no-repeat,
      repeating-linear-gradient(transparent 0 4cqw, #e3e8f3 4cqw 6cqw);
    animation: content var(--d) linear infinite;
  }
  @keyframes collapse {
    from {
      scale: 1;
      translate: 0 5cqw;
    }
    45%,
    100% {
      scale: 0.48;
      translate: 0 0;
    }
  }
  @keyframes content {
    0% {
      translate: 0 12cqw;
    }
    45% {
      translate: 0;
    }
    100% {
      background-position:
        0 -28cqw,
        0 -28cqw;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>Journal</b>
      <i />
      <article />
    </section>
  )
}

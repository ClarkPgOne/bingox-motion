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
    background:
      radial-gradient(circle at 85% 20%, #f8aff4, transparent 40%),
      linear-gradient(140deg, var(--ink), #282146);
    color: white;
  }
  b {
    font-size: 4cqw;
    font-style: italic;
  }
  span {
    position: relative;
    display: block;
    font: 4.2cqw monospace;
    width: 19ch;
    margin: 6cqw 0 3cqw;
    white-space: nowrap;
  }
  em {
    display: inline-block;
    width: 4ch;
    font-style: normal;
    animation: mask var(--d) var(--ease) infinite;
  }
  small {
    color: #ebeaff;
  }
  i {
    position: absolute;
    right: 0;
    top: 0;
    font-weight: 700;
    color: #fff2bc;
    animation: unmask var(--d) var(--ease) infinite;
  }
  article::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 28%, #ffffff42, transparent 69%);
    animation: sheen var(--d) var(--ease) infinite;
  }
  @keyframes sheen {
    0%,
    100% {
      translate: -85% 0;
    }
    48%,
    76% {
      translate: 85% 0;
    }
  }
  @keyframes mask {
    0%,
    100% {
      clip-path: inset(0);
    }
    43%,
    76% {
      clip-path: inset(0 0 0 100%);
    }
  }
  @keyframes unmask {
    0%,
    100% {
      clip-path: inset(0 100% 0 0);
    }
    43%,
    76% {
      clip-path: inset(0);
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>WALLET</b>
      <span>
        •••• •••• •••• <em>••••</em>
        <i>8260</i>
      </span>
      <small>VALID  12 / 28</small>
    </article>
  )
}

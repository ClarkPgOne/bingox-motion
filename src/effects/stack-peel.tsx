export const css = /* css */ `
  .view {
    background: #eae8ff;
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
    width: 41cqw;
    height: 41cqw;
    rotate: -7deg;
    border-radius: 1cqw;
    background: var(--ink);
    clip-path: polygon(0 0, 100% 0, 100% 84%, 84% 100%, 0 100%);
    animation: peel var(--d) var(--ease) infinite;
  }
  b {
    font-size: 6.4cqw;
  }
  i {
    background: #1f243977;
    height: 0.8cqw;
    margin-top: 5cqw;
  }
  i + i {
    width: 55%;
  }
  em {
    position: absolute;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, #fffbee 32%, #e9c567 50%, transparent 51%);
    width: 16%;
    aspect-ratio: 1;
    animation: fold var(--d) var(--ease) infinite;
  }
  @keyframes peel {
    50% {
      clip-path: polygon(0 0, 100% 0, 100% 46%, 46% 100%, 0 100%);
      rotate: 3deg;
    }
  }
  @keyframes fold {
    50% {
      width: 54%;
      filter: drop-shadow(-1.2cqw -1cqw 2cqw #47390047);
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>✳  Note</b>
      <i />
      <i />
      <em />
    </article>
  )
}

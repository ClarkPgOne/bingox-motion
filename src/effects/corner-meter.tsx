export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    width: 72cqw;
    height: 42cqw;
    border-radius: 3cqw;
    background: white;
    position: relative;
    overflow: hidden;
    color: #222537;
    box-shadow: 0 1.8cqw 4cqw #24385912;
  }
  i,
  b,
  em {
    position: absolute;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  section {
    position: absolute;
    inset: 4cqw 21cqw -55cqw 5cqw;
    background: repeating-linear-gradient(transparent 0 5cqw, #dbe5eb 5cqw 7cqw);
    animation: body var(--d) linear infinite;
  }
  b {
    top: 4cqw;
    right: 4cqw;
    width: 13cqw;
    color: var(--ink);
    border-radius: 50%;
    background: #eef5ff;
  }
  svg {
    display: block;
    width: 100%;
    stroke-dasharray: 57;
    animation: read var(--d) linear infinite;
  }
  @keyframes body {
    to {
      translate: 0 -50cqw;
    }
  }
  @keyframes read {
    from {
      stroke-dashoffset: 57;
    }
    to {
      stroke-dashoffset: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      <section />
      <b>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.7"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M12 3a9 9 0 1 1-.01 0" />
        </svg>
      </b>
    </article>
  )
}

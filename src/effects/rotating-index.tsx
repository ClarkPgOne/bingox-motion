export const css = /* css */ `
  .view {
    background: #ffebe5;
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
  section {
    background: #211a25;
    color: white;
  }
  b {
    position: absolute;
    top: 40%;
    left: 0;
    width: 100%;
    transform-origin: left center;
    padding-left: 20cqw;
    font-size: 8cqw;
    rotate: calc(23deg * var(--i));
    animation: index var(--d) linear infinite;
  }
  i {
    position: absolute;
    top: 49%;
    right: 3cqw;
    width: 13cqw;
    height: 1cqw;
  }
  @keyframes index {
    to {
      transform: rotate(-92deg);
    }
  }
`

export function Scene() {
  return (
    <section>
      {['Ideas', 'Design', 'Build', 'Launch', 'Learn'].map((v, i) => (
        <b style={'--i:' + i}>{v}</b>
      ))}
      <i />
    </section>
  )
}

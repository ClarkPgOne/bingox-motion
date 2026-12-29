export const css = /* css */ `
  .view {
    background: #261c1c;
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  h2 {
    font:
      italic bold 22cqw Georgia,
      serif;
    background: linear-gradient(
      116deg,
      #885431,
      var(--ink) 19%,
      #fff9c7 26%,
      #a46626 35%,
      #e3b568 45%,
      #fffad7 50%,
      #885431 58%,
      var(--ink) 69%,
      #fff9c7 76%,
      #a46626 85%,
      #e3b568 95%,
      #fffad7
    );
    background-size: 240%;
    background-clip: text;
    -webkit-background-clip: text;
    padding: 0 0.1em;
    color: transparent;
    filter: drop-shadow(0 0.4cqw 0.4cqw #0009);
    animation: gleam var(--d) var(--ease) infinite;
  }
  @keyframes gleam {
    50% {
      background-position: 100% 0;
    }
  }
`

export function Scene() {
  return <h2>Aurum</h2>
}

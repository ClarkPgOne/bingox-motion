export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    overflow: hidden;
    width: 76cqw;
    height: 43cqw;
    border-radius: 3cqw;
    background: #fff;
    box-shadow: 0 2cqw 4cqw #17358914;
    color: #1c2539;
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
  }
  b,
  section {
    position: absolute;
    left: 6cqw;
    top: 0;
    font: 800 13cqw/43cqw Arial;
    color: var(--ink);
    animation: scroll var(--d) linear infinite;
  }
  section {
    font-size: 8cqw;
    color: #171732;
    left: 29cqw;
  }
  i {
    bottom: 3cqw;
    left: 6cqw;
    height: 0.8cqw;
    background: var(--ink);
    width: 64cqw;
    transform-origin: left;
    animation: meter var(--d) linear infinite;
  }
  @keyframes scroll {
    to {
      translate: 0 -129cqw;
    }
  }
  @keyframes meter {
    from {
      scale: 0.1 1;
    }
    to {
      scale: 1 1;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>
        01
        <br />
        02
        <br />
        03
        <br />
        04
      </b>
      <section>
        Intro
        <br />
        Design
        <br />
        Develop
        <br />
        Release
      </section>
      <i />
    </article>
  )
}

export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    width: 49cqw;
    height: 31cqw;
    display: grid;
    place-items: center;
    border-radius: 4.5cqw;
    color: white;
    background:
      radial-gradient(
        circle at calc(50% + var(--x) * 50%) calc(50% + var(--y) * 50%),
        #fff8,
        transparent 56%
      ),
      linear-gradient(150deg, #759aff, var(--ink));
    font: italic 700 9cqw Arial;
    letter-spacing: -0.5cqw;
    box-shadow: 0 4cqw 6cqw #28368833;
    animation: tilt var(--d) var(--ease) infinite;
    transition: transform 0.25s;
  }
  .view[data-over] section {
    animation: none;
    transform: perspective(90cqw) rotateX(calc(-26deg * var(--y))) rotateY(calc(30deg * var(--x)));
  }
  @keyframes tilt {
    0%,
    100% {
      transform: perspective(90cqw) rotateX(-12deg) rotateY(22deg);
    }
    50% {
      transform: perspective(90cqw) rotateX(16deg) rotateY(-20deg);
    }
  }
`

export function Scene() {
  return <section>Tilt</section>
}

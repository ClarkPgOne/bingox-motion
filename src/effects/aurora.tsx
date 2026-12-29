export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  section {
    background: #141442;
  }
  section:after,
  section:before {
    content: '';
    position: absolute;
    inset: -22% -28%;
    background:
      radial-gradient(ellipse at 50% 67%, var(--ink), transparent 53%),
      radial-gradient(ellipse at 25% 42%, #31efd9, transparent 39%);
    filter: blur(3cqw);
    animation: move var(--d) var(--ease) infinite;
  }
  section:after {
    background: radial-gradient(ellipse at 70% 65%, #fd65c4, transparent 40%);
    animation-delay: calc(var(--d) * -0.36);
    mix-blend-mode: screen;
  }
  @keyframes move {
    0%,
    100% {
      transform: rotate(-16deg) translateY(-13%);
    }
    54% {
      transform: rotate(20deg) translateY(16%);
    }
  }
`

export function Scene() {
  return <section />
}

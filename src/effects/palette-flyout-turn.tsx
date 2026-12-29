import { Typography } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .sample {
    width: 73px;
    height: 73px;
    border-radius: 23px;
  }
  .row .panel {
    width: 183px;
  }
  .panel button {
    width: 29px;
    height: 29px;
    border-radius: 50%;
    border: 0;
    cursor: pointer;
  }

  .panel {
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: perspective(350px) rotateY(96deg);
      opacity: 0.1;
    }
    32%,
    73% {
      transform: perspective(350px) rotateY(0);
    }
  }
  .sample {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
`
export function Scene() {
  let active = '#ed6680'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="row" style="">
        <div class="sample" style={{ background: active }} />
        <div class="column panel">
          <Typography variant="heading">Brand color</Typography>
          <div class="row">
            {['#ed6680', '#eba131', '#29b589', '#5154fb'].map((tone) => (
              <button aria-label={tone} style={{ background: tone }} onClick={() => (active = tone)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

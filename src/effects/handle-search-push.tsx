import { Input, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .hits .row {
    height: 27px;
    color: var(--inktext);
  }
  .hits .row:nth-child(2) {
    animation-delay: calc(var(--d) * 0.07) !important;
  }
  .hits .row:nth-child(3) {
    animation-delay: calc(var(--d) * 0.14) !important;
  }

  .hits .row {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: translateX(-64px);
      opacity: 0;
    }
    33%,
    74% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-input {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    24%,
    71% {
      border-color: var(--ink);
      box-shadow:
        0 0 0 4px color-mix(in srgb, var(--ink) 19%, transparent),
        0 6px 17px color-mix(in srgb, var(--ink) 20%, transparent);
    }
  }
`
export function Scene() {
  let query = ''
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <Input type="search" icon="search" label="Find" placeholder="Find a file" bind:value={query} />
        <div class="hits">
          {['Mockups', 'Style guide', 'Design review']
            .filter((x) => x.includes(query))
            .map((name) => (
              <div class="row">
                <Icon name="folder" />
                {name}
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .zone {
    width: 258px;
    height: 121px;
    border: 2px dashed var(--ink);
    border-radius: 16px;
    background: #fff9;
    padding: 15px;
  }
  .file {
    position: absolute;
    top: 56px;
    right: 87px;
    background: white;
    border-radius: 7px;
    box-shadow: 0 7px 14px #1113;
  }

  .file {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      transform: translate(-60px, 32px) rotate(-24deg) scale(0.54);
      opacity: 0;
    }
    25% {
      transform: translate(-23px, -20px) rotate(12deg);
      opacity: 1;
    }
    42%,
    73% {
      transform: none;
      opacity: 1;
    }
  }
  .zone {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="zone center">
        <div class="disc">
          <Icon name="folder" size={20} />
        </div>
        <b>Drop files here</b>
      </div>
      <div class="file">
        <Tag dot tone="primary">
          PNG
        </Tag>
      </div>
    </section>
  )
}

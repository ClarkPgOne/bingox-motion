import { Button, Dialog, Avatar } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .shade {
    position: absolute;
    inset: 8px 17px;
    border-radius: 16px;
    background: linear-gradient(130deg, #14295738, #13173570);
    pointer-events: none;
    animation: shade var(--d) var(--ease) infinite both;
  }
  @keyframes shade {
    0%,
    100% {
      opacity: 0.15;
    }
    33%,
    79% {
      opacity: 1;
    }
  }
  .overlay {
    position: absolute;
    inset: 0;
  }
  .overlay .bx-overlay {
    display: block;
    position: absolute;
    inset: 0;
    width: 240px;
    max-height: 169px;
    height: max-content;
    margin: auto;
    overflow: visible;
  }
  .overlay .bx-overlay > div {
    padding: 14px 17px;
  }
  .overlay .bx-overlay header {
    font-size: 15px;
    margin-bottom: 9px;
  }
  .overlay .bx-overlay.bx-drawer {
    width: 204px;
    right: 17px;
    margin-right: 0;
    height: 182px;
    max-height: 182px;
    border-radius: 0 16px 16px 0;
  }
  .overlay .bx-overlay.bx-drawer > div {
    height: 100%;
  }

  .overlay .bx-overlay {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      transform: translateY(-40px) scale(0.94);
      opacity: 0;
    }
    29% {
      transform: translateY(5px);
    }
    36%,
    77% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-avatar {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      transform: translateX(-45px) rotate(-180deg) scale(0.45);
      opacity: 0;
    }
    35%,
    75% {
      transform: none;
      opacity: 1;
    }
  }
`
export function Scene() {
  let visible = true
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Button onClick={() => (visible = true)}>Share link</Button>
      {visible && (
        <div class="overlay">
          <div class="shade" />
          <Dialog
            open={false}
            onUpdateOpen={() => (visible = false)}
            closeLabel="Close panel"
            title="Share link"
          >
            <div class="split">
              <Avatar name="L" tone="primary" size={28} />
              <Avatar name="Z" tone="info" size={28} />
              <Avatar name="W" tone="warning" size={28} />
              <Button size="sm" variant="primary" icon="copy">
                Copy
              </Button>
            </div>
          </Dialog>
        </div>
      )}
    </section>
  )
}

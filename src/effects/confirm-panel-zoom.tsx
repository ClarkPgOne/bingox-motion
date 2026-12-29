import { Button, Dialog } from '@bingox/ui'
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
    9%,
    100% {
      transform: scale(0.68);
      opacity: 0.08;
      filter: blur(6px);
    }
    34%,
    74% {
      opacity: 1;
      transform: scale(1);
      filter: blur(0);
    }
  }
  .bx-overlay .bx-btn {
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
  let visible = true
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Button onClick={() => (visible = true)}>Publish changes?</Button>
      {visible && (
        <div class="overlay">
          <div class="shade" />
          <Dialog
            open={false}
            onUpdateOpen={() => (visible = false)}
            closeLabel="Close panel"
            title="Publish changes?"
          >
            <div class="column">
              <small>Your team will see these changes.</small>
              <Button size="sm" onClick={() => (visible = false)}>
                Publish
              </Button>
            </div>
          </Dialog>
        </div>
      )}
    </section>
  )
}

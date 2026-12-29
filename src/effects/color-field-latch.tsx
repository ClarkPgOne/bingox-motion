import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .surface {
    position: relative;
    width: 288px;
    padding: 15px 16px;
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: 18px;
    box-shadow: 0 13px 34px #15234324;
    display: grid;
    gap: 10px;
  }
  .surface b,
  .surface small {
    white-space: nowrap;
  }
  .surface button {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    cursor: pointer;
    border: 3px solid var(--paper);
    box-shadow: 0 0 0 1px var(--border);
  }
  .surface i {
    height: 10px;
    border-radius: 6px;
    transition: background 0.3s;
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: translateX(-20px) skewX(-12deg);
      opacity: 0;
    }
    23% {
      transform: translateX(3px) skewX(1deg);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: none;
    }
  }
  .focus {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    46%,
    66% {
      filter: brightness(1.18);
      outline: 2px solid var(--inktext);
      outline-offset: 2px;
      border-radius: 7px;
    }
  }
`
export function Scene() {
  let hex = '#695bef'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="palette" size={17} />
            Accent color
          </b>
          <small>{hex}</small>
        </div>
        <div class="split">
          <button
            aria-label="#695bef"
            class="entry"
            style="background:#695bef;--n:0"
            onClick={() => (hex = '#695bef')}
          />
          <button
            aria-label="#248fe4"
            class="entry"
            style="background:#248fe4;--n:1"
            onClick={() => (hex = '#248fe4')}
          />
          <button
            aria-label="#0ab895"
            class="entry"
            style="background:#0ab895;--n:2"
            onClick={() => (hex = '#0ab895')}
          />
          <button
            aria-label="#ff9867"
            class="entry"
            style="background:#ff9867;--n:3"
            onClick={() => (hex = '#ff9867')}
          />
          <button
            aria-label="#f24b7e"
            class="entry"
            style="background:#f24b7e;--n:4"
            onClick={() => (hex = '#f24b7e')}
          />
        </div>
        <i class="focus" style={{ background: hex }} />
      </div>
    </section>
  )
}

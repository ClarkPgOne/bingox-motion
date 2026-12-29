import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .voice {
    height: 66px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .voice i {
    background: linear-gradient(#71fbe2, var(--ink));
    width: 4px;
    border-radius: 5px;
  }

  .voice i {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      scale: 1 0.35;
    }
    18%,
    62% {
      scale: 1 1.1;
    }
    32%,
    79% {
      scale: 1 0.25;
    }
    49% {
      scale: 1 0.8;
    }
  }
  small {
    animation-timing-function: steps(12) !important;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    9%,
    100% {
      clip-path: inset(0 100% 0 0);
    }
    60%,
    85% {
      clip-path: inset(0);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="message" size={19} />
            Transcript
          </div>
          <Tag dot tone="primary">
            Listening
          </Tag>
        </div>
        <div class="voice">
          <i style="height:6px;animation-delay:calc(var(--d)*0)!important" />
          <i style="height:10px;animation-delay:calc(var(--d)*0.021)!important" />
          <i style="height:18px;animation-delay:calc(var(--d)*0.042)!important" />
          <i style="height:16px;animation-delay:calc(var(--d)*0.063)!important" />
          <i style="height:11px;animation-delay:calc(var(--d)*0.084)!important" />
          <i style="height:31px;animation-delay:calc(var(--d)*0.105)!important" />
          <i style="height:38px;animation-delay:calc(var(--d)*0.126)!important" />
          <i style="height:21px;animation-delay:calc(var(--d)*0.147)!important" />
          <i style="height:24px;animation-delay:calc(var(--d)*0.168)!important" />
          <i style="height:51px;animation-delay:calc(var(--d)*0.189)!important" />
          <i style="height:49px;animation-delay:calc(var(--d)*0.21)!important" />
          <i style="height:15px;animation-delay:calc(var(--d)*0.231)!important" />
          <i style="height:40px;animation-delay:calc(var(--d)*0.252)!important" />
          <i style="height:63px;animation-delay:calc(var(--d)*0.273)!important" />
          <i style="height:48px;animation-delay:calc(var(--d)*0.294)!important" />
          <i style="height:7px;animation-delay:calc(var(--d)*0.315)!important" />
          <i style="height:50px;animation-delay:calc(var(--d)*0.336)!important" />
          <i style="height:63px;animation-delay:calc(var(--d)*0.357)!important" />
          <i style="height:37px;animation-delay:calc(var(--d)*0.378)!important" />
          <i style="height:19px;animation-delay:calc(var(--d)*0.399)!important" />
          <i style="height:51px;animation-delay:calc(var(--d)*0.42)!important" />
          <i style="height:50px;animation-delay:calc(var(--d)*0.441)!important" />
          <i style="height:21px;animation-delay:calc(var(--d)*0.462)!important" />
          <i style="height:23px;animation-delay:calc(var(--d)*0.483)!important" />
          <i style="height:39px;animation-delay:calc(var(--d)*0.504)!important" />
          <i style="height:30px;animation-delay:calc(var(--d)*0.525)!important" />
          <i style="height:9px;animation-delay:calc(var(--d)*0.546)!important" />
          <i style="height:17px;animation-delay:calc(var(--d)*0.567)!important" />
          <i style="height:18px;animation-delay:calc(var(--d)*0.588)!important" />
          <i style="height:10px;animation-delay:calc(var(--d)*0.609)!important" />
        </div>
        <small>Today we’ll talk about interaction…</small>
      </div>
    </section>
  )
}

import { Form, Input, Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-form {
    display: grid;
    gap: 11px;
  }
  .bx-btn {
    width: 100%;
  }

  .bx-btn {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    20%,
    65% {
      transform: translateY(4px) scale(0.88);
    }
    31%,
    75% {
      transform: scale(1.07);
    }
    43%,
    92% {
      transform: none;
    }
  }
  .bx-btn svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    97%,
    100% {
      transform: scale(0.15);
      opacity: 0;
    }
    31% {
      transform: scale(1.16);
      opacity: 1;
    }
    40%,
    76% {
      transform: scale(1);
      opacity: 1;
    }
  }
`
export function Scene() {
  let sent = false
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Form label="Apply" onSubmit={() => (sent = true)}>
          <Input required name="team" icon="user" placeholder="Team name" defaultValue="Design team" />
          <Button type="submit" icon="check">
            {sent ? 'Submitted' : 'Apply now'}
          </Button>
        </Form>
      </div>
    </section>
  )
}

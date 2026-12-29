export const css = /* css */ `
  .view {
    background: #e6ebf7;
    color: var(--ink);
  }
  article {
    position: relative;
    border-radius: 4cqw;
    background: white;
    width: 60cqw;
    height: 36cqw;
    box-shadow: 0 3cqw 8cqw #1324491c;
    color: #232942;
    overflow: hidden;
    padding: 5cqw;
    font-size: 4cqw;
  }
  b {
    display: block;
  }
  i {
    display: block;
    font-style: normal;
  }
  svg {
    display: block;
    width: 100%;
  }
  small {
    font-size: 3cqw;
    font-weight: 500;
    color: #7b8498;
  }
  article {
    display: flex;
    gap: 0;
    width: 75cqw;
    justify-content: end;
    padding: 0;
    height: 21cqw;
  }
  b {
    color: white;
    background: var(--ink);
    width: 17cqw;
    font-size: 4cqw;
    display: grid;
    place-items: center;
  }
  b:first-child {
    background: #4271ef;
  }
  section {
    position: absolute;
    inset: 0;
    background: white;
    padding: 5.2cqw 0 0 22cqw;
    font-weight: bold;
    font-size: 4.6cqw;
    animation: slide var(--d) var(--ease) infinite;
  }
  i {
    animation: avatar var(--d) var(--ease) infinite;
    position: absolute;
    width: 12cqw;
    height: 12cqw;
    left: 5cqw;
    top: 4.5cqw;
    border-radius: 50%;
    background: linear-gradient(140deg, #ffc983, var(--ink));
  }
  small {
    display: block;
    margin-top: 1cqw;
  }
  @keyframes avatar {
    33%,
    71% {
      translate: -21cqw;
    }
  }
  @keyframes slide {
    33%,
    71% {
      right: 34cqw;
      padding-left: 4cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>Archive</b>
      <b>Delete</b>
      <section>
        <i />
        Design<small>2 new messages</small>
      </section>
    </article>
  )
}

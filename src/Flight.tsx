import { t } from './i18n'
import { effect, onCleanup } from 'bingox'
import artwork from '../public/flight.svg?raw'

// Keep the illustration independent of the gallery's component and animation lifetimes.
export function Flight(props: { paused: boolean }) {
  function attach(host: HTMLButtonElement) {
    const svg = new DOMParser().parseFromString(artwork, 'image/svg+xml').documentElement
    svg.setAttribute('aria-hidden', 'true')
    host.append(svg)
    const part = (name: string) => svg.querySelector<SVGElement>('#flight-' + name)!
    const craft = part('craft'),
      wake = part('wake'),
      ground = part('ground'),
      shine = part('glint')
    const rings = part('rings'),
      dash = part('dash'),
      wind = part('wind'),
      flare = part('flare')
    const near = part('near'),
      far = part('far')
    // The back halves of both orbits pass behind the play symbol.
    const satellites = Array.from(near.children, (node, i) => {
      const outer = i % 2 === 0,
        tilt = ((outer ? -11 : 13) * Math.PI) / 180
      return {
        node,
        r: Number(node.getAttribute('r')),
        rx: outer ? 168 : 132,
        ry: outer ? 36 : 32,
        cos: Math.cos(tilt),
        sin: Math.sin(tilt),
        speed: [0.96, -1.23, 0.96, -1.23][i],
        phase: [0.73, 3.65, 3.9, 0.51][i],
      }
    })
    const stars = Array.from(part('sparks').children, (node) => ({
      node,
      x: Number(node.getAttribute('x')),
      y: Number(node.getAttribute('y')),
    }))
    function move(el: Element, x: number, y: number, transform = '') {
      el.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') ' + transform)
    }

    let frame = 0,
      last = 0,
      time = 0,
      orbit = 0,
      visible = false,
      paused = true
    let dx = 0,
      dy = 0,
      x = 0,
      y = 0,
      hover = 0,
      over = false,
      launch = 1
    function draw(dt: number) {
      const smooth = 1 - Math.exp(-dt * 9)
      x += (dx - x) * smooth
      y += (dy - y) * smooth
      hover += (Number(over) - hover) * smooth
      launch = Math.min(1, launch + dt / 1.08)
      const boost = Math.sin(launch * Math.PI) ** 2
      const thrust = boost * Math.sin((launch - 0.19) * Math.PI * 1.65)
      time += dt
      orbit += dt * (1 + 0.48 * hover + 3.8 * boost)
      const bob = Math.sin(time * 1.86)
      const shiftX = 12 * x + 6 * Math.sin(time * 1.42) + 49 * thrust
      const shiftY = 9 * y + 8 * bob - 6 * thrust
      move(
        craft,
        shiftX + 220,
        shiftY + 69,
        'rotate(' +
          (3.7 * bob + 7 * y - 8 * boost) +
          ') scale(' +
          (1 + 0.047 * hover + 0.056 * boost) +
          ') translate(-220 -69)',
      )
      move(wake, -12 * Math.cos(time * 2) - 9 * hover - 36 * boost, -2.6 * bob)
      move(
        ground,
        220 + shiftX,
        0,
        'scale(' + (0.93 + 0.11 * bob + 0.14 * boost) + ' 1) translate(-220 0)',
      )
      shine.setAttribute('x', String(-66 + Math.min(1, ((time + 0.31) % 3.5) / 1.35) * 209))
      wind.setAttribute('stroke-dashoffset', String(-orbit * 86))
      dash.setAttribute('stroke-dashoffset', String(-orbit * 53))
      move(rings, -7 * x, -6 * y)
      for (const s of satellites) {
        const angle = s.phase + s.speed * orbit,
          z = Math.sin(angle)
        const X = s.rx * Math.cos(angle),
          Y = s.ry * z
        const layer = z > 0 ? near : far
        if (s.node.parentNode !== layer) layer.append(s.node)
        s.node.setAttribute('cx', String(210 + s.cos * X - s.sin * Y - 7 * x))
        s.node.setAttribute('cy', String(72 + s.sin * X + s.cos * Y - 6 * y))
        s.node.setAttribute('opacity', String(0.91 + 0.09 * z))
        s.node.setAttribute('r', String(s.r * (0.89 + 0.29 * z)))
      }
      stars.forEach((star, i) => {
        const amount = 0.68 + 0.39 * Math.sin(orbit * 2.9 + i * 1.65) + 0.52 * boost
        move(
          star.node,
          star.x + 5 * x,
          star.y + 4 * y,
          'rotate(' +
            (time * 36 + i * 30) +
            ') scale(' +
            amount +
            ') translate(' +
            -star.x +
            ' ' +
            -star.y +
            ')',
        )
      })
      flare.setAttribute('opacity', String(boost * 0.88))
      if (boost > 0) move(flare, 218, 70, 'scale(' + (0.29 + launch * 1.45) + ') translate(-218 -70)')
    }
    function tick(now: number) {
      draw(last ? Math.min(0.06, (now - last) / 1000) : 0)
      last = now
      frame = requestAnimationFrame(tick)
    }
    function update() {
      if (!visible || document.hidden || paused) {
        cancelAnimationFrame(frame)
        frame = last = 0
      } else if (!frame) frame = requestAnimationFrame(tick)
    }
    function point(event: PointerEvent) {
      const box = host.getBoundingClientRect()
      dx = (2 * (event.clientX - box.left)) / box.width - 1
      dy = (2 * (event.clientY - box.top)) / box.height - 1
      over = true
    }
    const controls = new AbortController()
    const options = { signal: controls.signal }
    host.addEventListener('pointermove', point, options)
    host.addEventListener(
      'pointerleave',
      () => {
        over = false
        dx = dy = 0
      },
      options,
    )
    host.addEventListener(
      'click',
      () => {
        launch = 0
      },
      options,
    )
    document.addEventListener('visibilitychange', update, options)
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      update()
    })
    observer.observe(host)
    draw(0)
    effect(() => {
      paused = props.paused
      update()
    })
    onCleanup(() => {
      controls.abort()
      observer.disconnect()
      cancelAnimationFrame(frame)
    })
  }
  return (
    <button type="button" class="artwork" aria-label={t('boost')} disabled={props.paused} ref={attach} />
  )
}

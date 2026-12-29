import type { Renderer, Surface } from './canvas'

// A single triangle covers the display. Each scene supplies a linear-time RGB field.
const vertex = `#version 300 es
void main(){
  vec2 uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`
const uniforms = `#version 300 es
precision highp float;
uniform vec2 resolution, pointer, tap;
uniform vec3 ink;
uniform float time, zoom, pulse, focus;
out vec4 pixel;
const float TAU=6.28318530718;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`
const main = `
void main(){
  vec2 p=(2.*gl_FragCoord.xy-resolution)/(resolution.y*zoom);
  pixel=vec4(clamp(scene(p),0.,1.),1.);
}`

function compile(fragment: string): Surface | undefined {
  const el = document.createElement('canvas')
  const gl = el.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false })
  if (!gl) return
  const program = gl.createProgram()!
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, uniforms + fragment + main],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Shader unavailable, using Canvas', gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return
  }
  const loc = (name: string) => gl.getUniformLocation(program, name)
  const u = {
    size: loc('resolution'),
    time: loc('time'),
    pointer: loc('pointer'),
    tap: loc('tap'),
    focus: loc('focus'),
    ink: loc('ink'),
    zoom: loc('zoom'),
    pulse: loc('pulse'),
  }
  el.dataset.renderer = 'webgl2'
  return {
    el,
    draw(t, p, o) {
      gl.viewport(0, 0, el.width, el.height)
      gl.useProgram(program)
      const color = parseInt(o.color.slice(1), 16)
      gl.uniform2f(u.size, el.width, el.height)
      gl.uniform1f(u.time, t * Math.PI * 2)
      gl.uniform1f(u.zoom, o.scale)
      gl.uniform2f(u.pointer, p.x, -p.y)
      gl.uniform2f(u.tap, (p.tapX * el.width) / el.height, -p.tapY)
      gl.uniform1f(u.focus, p.focus)
      gl.uniform1f(u.pulse, p.pulse)
      gl.uniform3f(u.ink, (color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

// Reuse the context across synchronous parameter changes, and release it on unmount.
export function webgl(fragment: string): Renderer {
  const live = new WeakMap<HTMLElement, Surface>()
  return (view) => {
    const surface = live.get(view) ?? compile(fragment)
    if (!surface) return
    live.set(view, surface)
    return {
      ...surface,
      dispose() {
        queueMicrotask(() => {
          if (!surface.el.parentNode) {
            surface.dispose()
            live.delete(view)
          }
        })
      },
    }
  }
}

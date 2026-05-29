// src/components/PlasmaCanvas.jsx
import { useEffect, useRef } from 'react'

const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`
const FS = `
precision highp float;
uniform float t;
uniform vec2 res;
uniform vec2 mouse;
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
  vec2 m=(mouse/res-.5)*2.;
  float plasma=
    sin(uv.x*4.+t*.7+sin(uv.y*3.+t*.5)*1.5)+
    sin(uv.y*3.5-t*.6+sin(uv.x*2.5+t*.4)*1.8)+
    sin((uv.x+uv.y)*3.+t*.5)+
    sin(sqrt(uv.x*uv.x+uv.y*uv.y)*5.-t*.9+m.x)+
    sin(length(uv-m*.3)*8.-t*1.2)*0.4;
  plasma=plasma*.22+.5;
  vec3 col=vec3(
    plasma*0.32+0.04,
    plasma*0.09,
    plasma*0.52+0.14
  );
  col+=vec3(sin(plasma*3.14+t*.3)*.05,0.,sin(plasma*6.28-t*.4)*.07);
  col=clamp(col,0.,1.);
  gl_FragColor=vec4(col,0.52);
}`

export default function PlasmaCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return

    const parent = canvas.parentElement
    const resize = () => {
      canvas.width  = parent.offsetWidth
      canvas.height = parent.offsetHeight
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const mk = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src); gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, mk(gl.VERTEX_SHADER, VS))
    gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(prog); gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const pLoc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(pLoc)
    gl.vertexAttribPointer(pLoc, 2, gl.FLOAT, false, 0, 0)

    const tU = gl.getUniformLocation(prog, 't')
    const rU = gl.getUniformLocation(prog, 'res')
    const mU = gl.getUniformLocation(prog, 'mouse')

    let mouse = [0, 0]
    const onMouse = e => { mouse = [e.clientX, window.innerHeight - e.clientY] }
    document.addEventListener('mousemove', onMouse)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    let raf
    const draw = t => {
      raf = requestAnimationFrame(draw)
      gl.uniform1f(tU, t * 0.001)
      gl.uniform2f(rU, canvas.width, canvas.height)
      gl.uniform2f(mU, mouse[0], mouse[1])
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}
    />
  )
}

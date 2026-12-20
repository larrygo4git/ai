import { useEffect, useRef, useState } from 'react'

const { sin, cos, PI } = Math
const tau = PI * 2

// Sample a twisted tube in 3D, then project onto a tilted viewing plane.
function render(ctx: CanvasRenderingContext2D, time: number, tilt: number) {
  const scale = ctx.canvas.width / 600
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, 600, 500)
  ctx.translate(300, 250)
  ctx.rotate(-0.46)
  ctx.globalCompositeOperation = 'lighter'
  const pitch = 0.8 + tilt
  const cp = cos(pitch), sp = sin(pitch)
  const ink = ctx.createLinearGradient(-210, -160, 140, 200)
  ink.addColorStop(0, '#437cff')
  ink.addColorStop(0.55, '#14cfd5')
  ink.addColorStop(1, '#69ffbb')
  ctx.fillStyle = ctx.strokeStyle = ink

  for (let j = 0; j < 84; j++) {
    const phase = j * tau / 84
    const width = 58 + 15 * cos(phase * 5)
    ctx.beginPath()
    for (let k = 0; k <= 224; k++) {
      const u = k * tau / 224
      const v = phase + 2 * u + time
      const radius = 164 + width * cos(v) + 18 * sin(3 * u + time)
      const x = radius * cos(u)
      const y = radius * sin(u)
      const z = width * sin(v) + 49 * sin(2 * u - time)
      const screenY = y * cp + z * sp
      const depth = (y * sp - z * cp + 260) / 520
      const size = 0.5 + depth * 1.35
      ctx.lineTo(x, screenY)
      ctx.globalAlpha = 0.12 + depth * 0.72
      ctx.fillRect(x, screenY, size, size)
    }
    ctx.globalAlpha = j % 7 === 0 ? 0.42 : 0.105
    ctx.lineWidth = 0.7
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

export default function Field({ english }: { english: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  const tilt = useRef(0)
  const [running, setRunning] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const element = canvas.current!
    const ctx = element.getContext('2d')
    if (!ctx) return
    let frame = 0
    let last = 0
    let target = 0
    function animate(now: number) {
      if (now - last >= 32) {
        time.current += Math.min(now - last, 50) * 0.00034
        tilt.current += (target - tilt.current) * 0.09
        render(ctx!, time.current, tilt.current)
        last = now
      }
      frame = requestAnimationFrame(animate)
    }
    render(ctx, time.current, tilt.current)
    if (!running) return
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(animate)
    })
    observer.observe(element)
    function move(event: PointerEvent) {
      target = (event.offsetY / element.clientHeight - 0.5) * 0.68
    }
    function reset() { target = 0 }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
    }
  }, [running])

  const label = running ? (english ? 'Pause' : '暂停') : (english ? 'Play' : '播放')
  return (
    <figure>
      <canvas ref={canvas} width="1200" height="1000" aria-label={english ? '3D particle torus' : '三维粒子环'} />
      <figcaption>
        FIG. 01 / TORUS FIELD
        <button onClick={() => setRunning(!running)} aria-label={label} title={label}>
          {running ? 'Ⅱ' : '▶'}
        </button>
      </figcaption>
    </figure>
  )
}


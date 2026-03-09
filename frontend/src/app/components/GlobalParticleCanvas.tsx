import { useEffect, useRef } from "react"

interface Dot {
  ring: number
  angle: number
  ringRadius: number
  ringPhase: number
  cx: number
  cy: number
  vx: number
  vy: number
  color: string
  baseAlpha: number
  r: number
}

// ═══════════════════════════════════════════════
// CURSOR-FOLLOWING SINGLE ORIGIN RIPPLE SYSTEM
// One ripple center — smoothly follows cursor.
// Rings always centered on the moving origin.
// Bloom on cursor stop. Glow at center.
// ═══════════════════════════════════════════════

const RINGS = 8
const RING_SPACING = 48
const RING_OFFSET = 36
const RIPPLE_SPEED = 0.005
const RIPPLE_AMP = 12
const BLOOM_SPEED = 3.8
const HOME_PULL = 0.028
const DAMP = 0.87
const FOLLOW_SPEED = 0.09 // how fast origin chases cursor

const DOTS_PER_RING = (ring: number) => 16 + ring * 6

const RING_COLORS = [
  { hex: "#1B2A6B", alpha: 0.45 },
  { hex: "#0099D9", alpha: 0.4 },
  { hex: "#1B2A6B", alpha: 0.35 },
  { hex: "#0099D9", alpha: 0.3 },
  { hex: "#1B2A6B", alpha: 0.25 },
  { hex: "#0099D9", alpha: 0.2 },
  { hex: "#1B2A6B", alpha: 0.15 },
  { hex: "#0099D9", alpha: 0.1 },
]

export function GlobalParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Disable on mobile/touch devices
    if ("ontouchstart" in window) {
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let W: number, H: number
    let origin = { x: 0, y: 0 } // smooth-follows cursor
    let mouse = { x: 0, y: 0 } // raw cursor
    let hasMouseMoved = false
    let dots: Dot[] = []
    let blooming = false
    let bloomTimer: ReturnType<typeof setTimeout> | null = null
    let time = 0

    function resize() {
      if (!canvas) return
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      origin.x = W / 2
      origin.y = H / 2
      mouse.x = W / 2
      mouse.y = H / 2
      buildDots()
    }

    function buildDots() {
      dots = []
      for (let ring = 0; ring < RINGS; ring++) {
        const count = DOTS_PER_RING(ring)
        const ringRadius = RING_OFFSET + ring * RING_SPACING
        const col = RING_COLORS[ring]
        const ringPhase = ring * (Math.PI * 0.55) // outer rings lag = wave travels outward

        for (let d = 0; d < count; d++) {
          const angle = (d / count) * Math.PI * 2
          const hx = origin.x + Math.cos(angle) * ringRadius
          const hy = origin.y + Math.sin(angle) * ringRadius
          dots.push({
            ring,
            angle,
            ringRadius,
            ringPhase,
            cx: hx,
            cy: hy,
            vx: 0,
            vy: 0,
            color: col.hex,
            baseAlpha: col.alpha,
            r: 2.4 - ring * 0.12,
          })
        }
      }
    }

    function update() {
      time += RIPPLE_SPEED

      // Origin smoothly lerps toward cursor
      origin.x += (mouse.x - origin.x) * FOLLOW_SPEED
      origin.y += (mouse.y - origin.y) * FOLLOW_SPEED

      for (const d of dots) {
        if (blooming) {
          d.cx += d.vx
          d.cy += d.vy
          d.vx *= DAMP
          d.vy *= DAMP
          // Pull back to home ring around live origin
          const homeX = origin.x + Math.cos(d.angle) * d.ringRadius
          const homeY = origin.y + Math.sin(d.angle) * d.ringRadius
          d.vx += (homeX - d.cx) * HOME_PULL
          d.vy += (homeY - d.cy) * HOME_PULL
        } else {
          // Wave propagates outward — inner rings peak before outer
          const wave = Math.sin(time * 5 - d.ringPhase) * RIPPLE_AMP
          const r = d.ringRadius + wave
          const targetX = origin.x + Math.cos(d.angle) * r
          const targetY = origin.y + Math.sin(d.angle) * r

          d.vx += (targetX - d.cx) * 0.18
          d.vy += (targetY - d.cy) * 0.18
          d.vx *= 0.78
          d.vy *= 0.78
          d.cx += d.vx
          d.cy += d.vy
        }
      }
    }

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)

      // Soft glow at origin — the "voice source"
      const glow = ctx.createRadialGradient(
        origin.x,
        origin.y,
        0,
        origin.x,
        origin.y,
        RING_OFFSET * 1.4
      )
      glow.addColorStop(0, "rgba(0,153,217,0.10)")
      glow.addColorStop(0.6, "rgba(0,153,217,0.04)")
      glow.addColorStop(1, "rgba(0,153,217,0)")
      ctx.beginPath()
      ctx.arc(origin.x, origin.y, RING_OFFSET * 1.4, 0, Math.PI * 2)
      ctx.fillStyle = glow
      ctx.fill()

      // Draw dots — no lines
      for (const d of dots) {
        const wave = Math.sin(time * 5 - d.ringPhase)
        const alphaPulse = 1 + wave * 0.25
        const finalAlpha = Math.min(0.75, Math.max(0.05, d.baseAlpha * alphaPulse))
        const rv = parseInt(d.color.slice(1, 3), 16)
        const gv = parseInt(d.color.slice(3, 5), 16)
        const bv = parseInt(d.color.slice(5, 7), 16)

        ctx.beginPath()
        ctx.arc(d.cx, d.cy, Math.max(0.5, d.r), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rv},${gv},${bv},${finalAlpha.toFixed(3)})`
        ctx.fill()
      }
    }

    function triggerBloom() {
      if (!hasMouseMoved) return
      blooming = true
      for (const d of dots) {
        const dx = d.cx - origin.x
        const dy = d.cy - origin.y
        const dist = Math.sqrt(dx * dx + dy * dy) || 1
        const spd = BLOOM_SPEED * (0.6 + Math.random() * 0.8)
        d.vx = (dx / dist) * spd
        d.vy = (dy / dist) * spd
      }
      setTimeout(() => {
        blooming = false
      }, 1000)
    }

    function loop() {
      update()
      draw()
      requestAnimationFrame(loop)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      hasMouseMoved = true

      // Reset bloom if moving
      blooming = false
      if (bloomTimer) {
        clearTimeout(bloomTimer)
      }
      bloomTimer = setTimeout(triggerBloom, 450)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", resize)
    resize()
    loop()

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", resize)
      if (bloomTimer) {
        clearTimeout(bloomTimer)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed top-0 left-0 h-full w-full"
      style={{ zIndex: 0 }}
    />
  )
}

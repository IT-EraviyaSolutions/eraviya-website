import { motion, useInView } from "motion/react"
import { useRef, useState, useEffect } from "react"

const stats = [
  { value: 5, suffix: "+", label: "Industries Served" },
  { value: 20, suffix: "+", label: "AI Systems Deployed" },
  { value: 99.9, suffix: "%", label: "Uptime SLA" },
  { value: 3, suffix: "×", label: "Avg. Efficiency Gain" },
]

function CountUpStat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const duration = 1800
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current += increment
      if (step >= steps) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <div ref={ref} className="text-center" style={{ padding: "36px 24px" }}>
      <div
        style={{
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontWeight: 800,
          fontSize: "48px",
          background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: "8px",
        }}
      >
        {count.toFixed(target % 1 !== 0 ? 1 : 0)}
        {suffix}
      </div>
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
          fontSize: "13px",
          color: "#6B7A99",
          lineHeight: 1.5,
        }}
      >
        {label}
      </p>
    </div>
  )
}

export function StatsStrip() {
  return (
    <section
      style={{
        zIndex: 1,
        position: "relative",
        background: "rgba(245, 248, 255, 0.92)",
        padding: "48px 7%",
      }}
    >
      <motion.div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "rgba(255, 255, 255, 0.90)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid #E2E8F5",
          borderRadius: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {stats.map((stat, idx) => (
          <div key={stat.label} className="relative">
            <CountUpStat target={stat.value} suffix={stat.suffix} label={stat.label} />
            {idx < stats.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "24px",
                  bottom: "24px",
                  width: "1px",
                  background: "#E2E8F5",
                }}
              />
            )}
          </div>
        ))}
      </motion.div>
    </section>
  )
}

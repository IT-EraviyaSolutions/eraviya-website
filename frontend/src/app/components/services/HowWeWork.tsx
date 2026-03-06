import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react"
import { useRef, useState } from "react"
import { useBreakpoint } from "../../hooks/useBreakpoint"

export function HowWeWork() {
  const bp = useBreakpoint()
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const steps = [
    {
      number: "01",
      name: "Discovery",
      description: "We map your operations, goals, and integration requirements.",
    },
    {
      number: "02",
      name: "Design",
      description: "Architecture planning, workflow design, and prototype sign-off.",
    },
    {
      number: "03",
      name: "Build",
      description: "Agile sprints, weekly demos, and continuous delivery.",
    },
    {
      number: "04",
      name: "Deploy",
      description: "Go-live support, monitoring setup, and ongoing optimization.",
    },
    {
      number: "05",
      name: "Maintenance",
      description: "Ongoing updates, performance monitoring, and bug fixes.",
    },
  ]

  // Track scroll progress for horizontal movement
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Horizontal movement: each step is 360px wide + 80px gap = 440px per step
  // For 5 steps: total width = ~2200px, need to scroll ~1760px to center last step
  const x = useTransform(scrollYProgress, [0, 1], ["0px", "-1760px"])

  // Track scroll progress for connector line animation
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest)
  })

  // Calculate which steps should be highlighted
  const getStepStyle = (index: number) => {
    const threshold = index / (steps.length - 1)
    const isPassed = scrollProgress >= threshold
    return isPassed
  }

  // Common section header component
  const SectionHeader = () => (
    <motion.div
      className="mb-12 text-center md:mb-16 lg:mb-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "4px",
          color: "#0099D9",
          textTransform: "uppercase",
          marginBottom: "16px",
        }}
      >
        OUR PROCESS
      </p>
      <h2
        style={{
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontSize: "clamp(32px, 5vw, 52px)",
          fontWeight: 800,
          background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: "16px",
        }}
      >
        How We Build
      </h2>
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "clamp(15px, 2vw, 18px)",
          color: "#6B7A99",
        }}
      >
        From discovery to deployment — clear, collaborative, and always in control.
      </p>
    </motion.div>
  )

  // Mobile: use grid layout without horizontal scroll
  if (bp === "mobile") {
    return (
      <section
        style={{
          background: "#F5F8FF",
          padding: "80px 7%",
        }}
      >
        <div className="mx-auto max-w-[1100px]">
          <SectionHeader />

          {/* Mobile Grid Layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "24px",
            }}
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "white",
                    border: "2px solid #0099D9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: "18px",
                      fontWeight: 800,
                      background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {step.number}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#1B2A6B",
                    marginBottom: "6px",
                  }}
                >
                  {step.name}
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    color: "#6B7A99",
                    lineHeight: 1.5,
                  }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Tablet: use 2x2 grid layout
  if (bp === "tablet") {
    return (
      <section
        style={{
          background: "#F5F8FF",
          padding: "clamp(60px, 8vh, 100px) 7%",
        }}
      >
        <div className="mx-auto max-w-[1000px]">
          <SectionHeader />

          {/* Tablet Grid Layout - 2x2 without connecting lines */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "clamp(28px, 4vw, 40px)",
            }}
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "white",
                    border: "2px solid #0099D9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                    boxShadow: "0 2px 12px rgba(0, 153, 217, 0.15)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: "20px",
                      fontWeight: 800,
                      background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {step.number}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#1B2A6B",
                    marginBottom: "10px",
                  }}
                >
                  {step.name}
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "#6B7A99",
                    lineHeight: 1.6,
                  }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Desktop only: Horizontal scroll animation (min-width: 1024px)
  return (
    <section
      ref={containerRef}
      style={{
        background: "rgba(255, 255, 255, 0.60)",
        height: "400vh",
        position: "relative",
      }}
    >
      {/* Sticky container for horizontal scroll */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Section Title (fixed at top) */}
        <motion.div
          style={{
            position: "absolute",
            top: "clamp(40px, 8vh, 80px)",
            left: "7%",
            right: "7%",
            zIndex: 10,
            pointerEvents: "none",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: "clamp(10px, 1.2vw, 12px)",
              fontWeight: 600,
              letterSpacing: "4px",
              color: "#0099D9",
              textTransform: "uppercase",
              marginBottom: "clamp(8px, 1.5vh, 12px)",
            }}
          >
            OUR PROCESS
          </p>
          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: "clamp(28px, 3.5vw, 48px)",
              fontWeight: 800,
              background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            How We Build
          </h2>
        </motion.div>

        {/* Horizontal scrolling content */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            paddingTop: "min(140px, 18vh)",
          }}
        >
          <motion.div
            style={{
              x,
              display: "flex",
              alignItems: "center",
              gap: "clamp(40px, 6vw, 80px)",
              paddingLeft: "max(7%, calc(50% - 160px))",
            }}
          >
            {steps.map((step, index) => {
              const isActive = getStepStyle(index)
              const stepProgress = Math.min(
                1,
                Math.max(0, scrollProgress * (steps.length - 1) - index + 1)
              )

              return (
                <div
                  key={step.number}
                  style={{
                    flexShrink: 0,
                    width: "clamp(260px, 28vw, 360px)",
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {/* Step Card */}
                  <motion.div
                    style={{
                      background: "white",
                      borderRadius: "clamp(16px, 2vw, 24px)",
                      padding: "clamp(24px, 4vw, 44px) clamp(20px, 3.5vw, 36px)",
                      boxShadow: "0 4px 32px rgba(27, 42, 107, 0.1)",
                      border: `2px solid ${isActive ? "#0099D9" : "#E2E8F5"}`,
                      width: "100%",
                      textAlign: "center",
                      transition: "border-color 0.3s ease",
                    }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Circle with animated border */}
                    <div
                      style={{
                        width: "clamp(52px, 5.5vw, 72px)",
                        height: "clamp(52px, 5.5vw, 72px)",
                        borderRadius: "50%",
                        background: isActive
                          ? "linear-gradient(135deg, #0099D9, #00C4FF)"
                          : "white",
                        border: `3px solid ${isActive ? "#0099D9" : "#E2E8F5"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto clamp(12px, 2vw, 20px)",
                        transition: "all 0.4s ease",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Plus Jakarta Sans, sans-serif",
                          fontSize: "clamp(17px, 2vw, 24px)",
                          fontWeight: 800,
                          color: isActive ? "white" : "#1B2A6B",
                          transition: "color 0.4s ease",
                        }}
                      >
                        {step.number}
                      </span>
                    </div>

                    {/* Step Name */}
                    <h3
                      style={{
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        fontSize: "clamp(16px, 1.8vw, 20px)",
                        fontWeight: 700,
                        color: "#1B2A6B",
                        marginBottom: "clamp(8px, 1.5vw, 12px)",
                      }}
                    >
                      {step.name}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "clamp(13px, 1.4vw, 15px)",
                        color: "#6B7A99",
                        lineHeight: 1.6,
                      }}
                    >
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Connecting Line to next step */}
                  {index < steps.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "100%",
                        width: "clamp(40px, 5.5vw, 80px)",
                        height: "3px",
                        zIndex: -1,
                      }}
                    >
                      {/* Background line */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: "100%",
                          backgroundImage:
                            "repeating-linear-gradient(90deg, #E2E8F5 0px, #E2E8F5 10px, transparent 10px, transparent 20px)",
                        }}
                      />
                      {/* Animated progress line */}
                      <motion.div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          height: "100%",
                          background: "linear-gradient(90deg, #0099D9, #00C4FF)",
                          width: `${stepProgress * 100}%`,
                        }}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            color: "#6B7A99",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: scrollProgress > 0.9 ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <span>Scroll to explore</span>
          <motion.div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              border: "2px solid #0099D9",
              borderTop: "2px solid transparent",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </section>
  )
}

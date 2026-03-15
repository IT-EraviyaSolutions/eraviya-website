import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { Sun, Layers, LayoutGrid, Mic } from "lucide-react"

const SERVICES_DATA = [
  {
    id: 1,
    icon: Mic,
    tag: "24/7 AUTONOMOUS OPS",
    title: "Intelligent Voice Agents",
    description:
      "AI voice systems that communicate, qualify leads, resolve queries, and escalate around the clock, every day.",
    bandGradient: "linear-gradient(135deg, #E6F7FD, #C8EEFA)",
  },
  {
    id: 2,
    icon: Sun,
    tag: "ADAPTIVE AI",
    title: "AI Sales Automation",
    description:
      "Custom intelligent applications that learn from data, adapt to context, and act with precision across your operations.",
    bandGradient: "linear-gradient(135deg, #EBF5FF, #D0E8F8)",
  },
  {
    id: 3,
    icon: Layers,
    tag: "WORKFLOW INTELLIGENCE",
    title: "Process Automation",
    description:
      "Automate complex multi-step workflows with AI that handles edge cases, exceptions, and escalations seamlessly.",
    bandGradient: "linear-gradient(135deg, #EDF0FD, #D8DEFA)",
  },
  {
    id: 4,
    icon: LayoutGrid,
    tag: "SCALABLE INFRASTRUCTURE",
    title: "Custom SaaS Applications",
    description:
      "Scalable cloud platforms engineered for enterprise performance, built around your exact operational needs.",
    bandGradient: "linear-gradient(135deg, #E8F0FE, #C5D5F8)",
  },
]

export function Services() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const cardSceneRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  const dotsRef = useRef<(HTMLDivElement | null)[]>([])
  const lastProgressRef = useRef(-1)
  const N = SERVICES_DATA.length

  useEffect(() => {
    const handleScroll = () => {
      const container = scrollContainerRef.current
      if (!container) return

      const containerRect = container.getBoundingClientRect()
      const containerTop = containerRect.top
      const containerHeight = container.offsetHeight
      const windowHeight = window.innerHeight

      // Calculate scroll progress relative to container
      const scrolled = -containerTop
      const totalScroll = containerHeight - windowHeight
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll))

      if (Math.abs(progress - lastProgressRef.current) < 0.001) return
      lastProgressRef.current = progress

      const cardPhase = 0.85
      const cards = cardRefs.current
      const dots = dotsRef.current

      if (progress < cardPhase) {
        const cardProgress = progress / cardPhase
        const floatIndex = cardProgress * N
        const dismissedCount = Math.floor(floatIndex)
        const subProgress = floatIndex - dismissedCount

        if (cardSceneRef.current) {
          cardSceneRef.current.style.opacity = "1"
        }
        if (scrollHintRef.current) {
          scrollHintRef.current.style.opacity = dismissedCount > 0 ? "0" : "1"
        }

        cards.forEach((el, i) => {
          if (!el) return

          // Dismissed cards
          if (i < dismissedCount) {
            el.style.transform = "translateY(-120%) rotate(0deg)"
            el.style.opacity = "0"
            el.style.zIndex = "0"
            return
          }

          // Remaining cards
          const remaining = N - dismissedCount
          const pos = i - dismissedCount
          const reversePos = remaining - 1 - pos
          let rot = (pos - (remaining - 1) / 2) * 4
          let yOff = reversePos * 8

          // Current card being animated
          if (i === dismissedCount) {
            const flyY = -120 * subProgress
            const eased =
              subProgress < 0.5
                ? 2 * subProgress * subProgress
                : 1 - Math.pow(-2 * subProgress + 2, 2) / 2
            el.style.transform = `translateY(${flyY}%) rotate(${rot * (1 - eased)}deg)`
            el.style.opacity = "1"
            el.style.zIndex = String(N + 1)
            return
          }

          // Cards behind current card
          if (pos > 0) {
            const eased =
              subProgress < 0.5
                ? 2 * subProgress * subProgress
                : 1 - Math.pow(-2 * subProgress + 2, 2) / 2
            const nextRemaining = remaining - 1
            const nextPos = pos - 1
            const nextReversePos = nextRemaining - 1 - nextPos
            const nextRot = (nextPos - (nextRemaining - 1) / 2) * 4
            const nextYOff = nextReversePos * 8
            rot = rot + (nextRot - rot) * eased
            yOff = yOff + (nextYOff - yOff) * eased
          }

          el.style.transform = `translateY(${yOff}px) rotate(${rot}deg)`
          el.style.opacity = "1"
          el.style.zIndex = String(N - pos)
        })

        // Update dots
        const activeIdx = Math.min(dismissedCount, N - 1)
        dots.forEach((d, i) => {
          if (d) {
            d.style.background = i === activeIdx ? "#0099D9" : "#ccc"
            d.style.transform = i === activeIdx ? "scale(1.3)" : "scale(1)"
          }
        })
      } else {
        // All cards dismissed
        cards.forEach((el) => {
          if (el) {
            el.style.transform = "translateY(-120%) rotate(0deg)"
            el.style.opacity = "0"
            el.style.zIndex = "0"
          }
        })
        dots.forEach((d) => {
          if (d) {
            d.style.background = "#ccc"
            d.style.transform = "scale(1)"
          }
        })
        if (scrollHintRef.current) {
          scrollHintRef.current.style.opacity = "0"
        }
        if (cardSceneRef.current) {
          cardSceneRef.current.style.opacity = "0"
        }
      }
    }

    // Initialize card positions
    const cards = cardRefs.current
    cards.forEach((el, i) => {
      if (!el) return
      const remaining = N
      const pos = i
      const reversePos = remaining - 1 - pos
      const rot = (pos - (remaining - 1) / 2) * 4
      const yOff = reversePos * 8
      el.style.transform = `translateY(${yOff}px) rotate(${rot}deg)`
      el.style.opacity = "1"
      el.style.zIndex = String(N - pos)
    })

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [N])

  return (
    <>
      <style>{`
        .services-scroll-container {
          height: 400vh;
          position: relative;
        }
        .services-sticky-wrapper {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 16px;
        }
        @media (min-width: 640px) {
          .services-sticky-wrapper {
            padding: 24px;
          }
        }
        @media (min-width: 1024px) {
          .services-sticky-wrapper {
            padding: 32px;
          }
        }
        .services-cards-scene {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: opacity 0.3s ease;
          position: relative;
          z-index: 10;
        }
        .services-card-stack {
          position: relative;
          width: 300px;
          height: 380px;
          z-index: 10;
        }
        @media (min-width: 380px) {
          .services-card-stack {
            width: 320px;
            height: 400px;
          }
        }
        @media (min-width: 640px) {
          .services-card-stack {
            width: 360px;
            height: 420px;
          }
        }
        .service-stack-card {
          position: absolute;
          width: 100%;
          border-radius: 24px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 2px 16px rgba(27, 42, 107, 0.06);
          transition: transform 0.05s linear, opacity 0.05s linear;
          will-change: transform, opacity;
        }
        .service-stack-card:hover {
          border: 1px solid rgba(0, 153, 217, 0.40);
          box-shadow: 0 24px 60px rgba(0, 153, 217, 0.16), 0 8px 24px rgba(27, 42, 107, 0.08);
        }
        .bg-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 60px;
          line-height: 1;
          background: linear-gradient(90deg, #0099D9, #1B2A6B);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          white-space: nowrap;
          z-index: 1;
          pointer-events: none;
          user-select: none;
          letter-spacing: 0.02em;
        }
        @media (min-width: 360px) {
          .bg-text {
            font-size: 75px;
          }
        }
        @media (min-width: 640px) {
          .bg-text {
            font-size: 100px;
          }
        }
        @media (min-width: 1024px) {
          .bg-text {
            font-size: 200px;
          }
        }
        @media (min-width: 1280px) {
          .bg-text {
            font-size: 230px;
          }
        }
        .service-progress-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ccc;
          transition: background 0.3s, transform 0.3s;
        }
        .services-scroll-hint {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 12px;
          color: #6B7A99;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          transition: opacity 0.4s;
        }
        .services-scroll-hint-arrow {
          width: 12px;
          height: 12px;
          border-right: 2px solid #0099D9;
          border-bottom: 2px solid #0099D9;
          transform: rotate(45deg);
          animation: servicesArrowBounce 1.2s infinite;
        }
        @keyframes servicesArrowBounce {
          0%, 100% { transform: rotate(45deg) translateY(0); }
          50% { transform: rotate(45deg) translateY(4px); }
        }
        .service-icon-glow {
          position: absolute;
          border-radius: 50%;
          width: 80px;
          height: 80px;
          background: radial-gradient(circle, rgba(0, 153, 217, 0.14), transparent);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
      `}</style>

      <div className="services-scroll-container bg-white/60" ref={scrollContainerRef}>
        <div className="services-sticky-wrapper">
          {/* Large Background Text */}
          <span className="bg-text">SERVICES</span>

          {/* Cards Scene */}
          <div className="services-cards-scene" ref={cardSceneRef}>
            <div className="services-card-stack z-10">
              {SERVICES_DATA.map((service, i) => {
                const Icon = service.icon
                return (
                  <Link
                    key={service.id}
                    to={`/services#service-${service.id}`}
                    className="block no-underline"
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      ref={(el) => {
                        cardRefs.current[i] = el
                      }}
                      className="service-stack-card"
                    >
                      {/* Glowing Gradient Line at Top */}
                      <div className="absolute top-0 right-0 left-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#0099D9] to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />

                      {/* Top Visual Band */}
                      <div
                        className="relative flex items-center justify-center"
                        style={{
                          background: service.bandGradient,
                          height: "140px",
                        }}
                      >
                        <div className="service-icon-glow" />
                        <Icon
                          style={{
                            width: "56px",
                            height: "56px",
                            color: "#0099D9",
                            opacity: 0.9,
                            strokeWidth: 2,
                          }}
                        />
                      </div>

                      {/* Card Body */}
                      <div className="px-6 pt-5 pb-6">
                        {/* Tag Pill */}
                        <div className="bg-primary/[0.08] border-primary/[0.20] mb-3 inline-block rounded-[50px] border px-[12px] py-1">
                          <span className="text-primary font-[Space_Grotesk,sans-serif] text-[9px] font-semibold tracking-[2px]">
                            {service.tag}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-heading text-secondary mb-2 text-[18px] font-bold">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="mb-4 font-sans text-[13px] leading-[1.65] font-normal text-[#6B7A99]">
                          {service.description}
                        </p>

                        {/* Learn More Link */}
                        <div className="flex cursor-pointer items-center gap-2">
                          <span className="text-primary font-sans text-[11px] font-semibold">
                            Learn more
                          </span>
                          <div className="bg-primary/[0.08] border-primary/[0.20] flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-[6px] border">
                            <svg
                              width="8"
                              height="8"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#0099D9"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

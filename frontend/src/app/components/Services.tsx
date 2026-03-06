import { motion } from "motion/react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { Sun, Layers, LayoutGrid, Mic } from "lucide-react"

const services = [
  {
    id: 1,
    icon: Sun,
    tag: "ADAPTIVE AI",
    title: "AI-Powered Applications",
    description:
      "Custom intelligent applications that learn from data, adapt to context, and act with precision across your operations.",
    bandGradient: "linear-gradient(135deg, #EBF5FF, #D0E8F8)",
  },
  {
    id: 2,
    icon: Layers,
    tag: "WORKFLOW INTELLIGENCE",
    title: "Process Automation",
    description:
      "Automate complex multi-step workflows with AI that handles edge cases, exceptions, and escalations seamlessly.",
    bandGradient: "linear-gradient(135deg, #EDF0FD, #D8DEFA)",
  },
  {
    id: 3,
    icon: LayoutGrid,
    tag: "SCALABLE INFRASTRUCTURE",
    title: "Custom SaaS Platforms",
    description:
      "Scalable cloud platforms engineered for enterprise performance, built around your exact operational needs.",
    bandGradient: "linear-gradient(135deg, #E6F7FD, #C8EEFA)",
  },
  {
    id: 4,
    icon: Mic,
    tag: "24/7 AUTONOMOUS OPS",
    title: "Intelligent Voice Agents",
    description:
      "AI voice systems that communicate, qualify leads, resolve queries, and escalate — around the clock, every day.",
    bandGradient: "linear-gradient(135deg, #E8F0FE, #C5D5F8)",
  },
]

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = service.icon

  return (
    <Link
      to={`/services#service-${service.id}`}
      className="block no-underline"
      style={{ textDecoration: "none" }}
    >
      <motion.div
        className="relative cursor-pointer"
        // Inline styles required: dynamic shadow and border based on isHovered state
        style={{
          background: "#FFFFFF",
          border: isHovered ? "1px solid rgba(0, 153, 217, 0.40)" : "1px solid #E2E8F5",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: isHovered
            ? "0 24px 60px rgba(0, 153, 217, 0.16), 0 8px 24px rgba(27, 42, 107, 0.08)"
            : "0 2px 16px rgba(27, 42, 107, 0.06)",
          transition: "all 320ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
        onMouseEnter={(e) => {
          setIsHovered(true)

          // Arrow box effect on card hover
          const card = e.currentTarget
          const box = card.querySelector(".learn-arrow-box") as HTMLElement
          const svg = card.querySelector(".learn-arrow-svg") as SVGElement
          const learnText = card.querySelector(".learn-text") as HTMLElement

          if (box) {
            box.style.background = "#0099D9"
            box.style.borderColor = "#0099D9"
            box.style.transform = "translateX(3px)"
          }
          if (svg) (svg as any).style.stroke = "white"
          if (learnText) learnText.style.color = "#007BB5"
        }}
        onMouseLeave={(e) => {
          setIsHovered(false)

          // Arrow box reset
          const card = e.currentTarget
          const box = card.querySelector(".learn-arrow-box") as HTMLElement
          const svg = card.querySelector(".learn-arrow-svg") as SVGElement
          const learnText = card.querySelector(".learn-text") as HTMLElement

          if (box) {
            box.style.background = "rgba(0,153,217,0.08)"
            box.style.borderColor = "rgba(0,153,217,0.20)"
            box.style.transform = "translateX(0)"
          }
          if (svg) (svg as any).style.stroke = "#0099D9"
          if (learnText) learnText.style.color = "#0099D9"
        }}
        whileHover={{ y: -10 }}
      >
        {/* Glowing Gradient Line at Top (appears on hover) */}
        {/* Inline style required: gradient background */}
        <motion.div
          className="absolute top-0 right-0 left-0 z-20 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #0099D9, #00C4FF, #0099D9, transparent)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Top Visual Band */}
        {/* Inline styles required: dynamic gradient, brightness filter, and height */}
        <motion.div
          className="relative flex items-center justify-center"
          style={{
            background: service.bandGradient,
            height: "160px",
            filter: isHovered ? "brightness(1.05)" : "brightness(1)",
            transition: "filter 320ms",
          }}
          initial={{ height: 0 }}
          whileInView={{ height: "160px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.12 + 0.2 }}
        >
          {/* Radial Glow Behind Icon */}
          {/* Inline style required: dynamic size based on hover state */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: isHovered ? "160px" : "120px",
              height: isHovered ? "160px" : "120px",
              background: "radial-gradient(circle, rgba(0, 153, 217, 0.14), transparent)",
              transition: "all 320ms",
            }}
          />

          {/* Icon */}
          {/* Inline style required: icon size and color */}
          <motion.div
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.32 }}
          >
            <Icon
              style={{
                width: "64px",
                height: "64px",
                color: "#0099D9",
                opacity: 0.9,
                strokeWidth: 2,
              }}
            />
          </motion.div>
        </motion.div>

        {/* Card Body */}
        <div className="px-8 pt-7 pb-8">
          {/* Tag Pill */}
          <div className="bg-primary/[0.08] border-primary/[0.20] mb-3.5 inline-block rounded-[50px] border px-[14px] py-1">
            <span className="text-primary font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2.5px]">
              {service.tag}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-heading text-secondary mb-2.5 text-[20px] font-bold">
            {service.title}
          </h3>

          {/* Description */}
          <p className="mb-5 font-sans text-[15px] leading-[1.75] font-normal text-[#6B7A99]">
            {service.description}
          </p>

          {/* Learn More Link */}
          <div className="flex cursor-pointer items-center gap-2">
            <span className="learn-text text-primary font-sans text-[12px] font-semibold transition-colors duration-[220ms]">
              Learn more
            </span>

            <div className="learn-arrow-box bg-primary/[0.08] border-primary/[0.20] flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-[6px] border transition-all duration-[220ms]">
              <svg
                className="learn-arrow-svg"
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0099D9"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transition: "stroke 220ms ease" }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden"
      style={{
        zIndex: 1,
        background: "rgba(255, 255, 255, 0.60)",
        paddingTop: "110px",
        paddingBottom: "110px",
        paddingLeft: "7%",
        paddingRight: "7%",
      }}
    >
      <div className="relative mx-auto max-w-[1280px]" style={{ zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
        >
          {/* Label with Decorative Lines */}
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="bg-primary/[0.4] h-px w-10" />
            <p className="text-primary font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] uppercase">
              WHAT WE BUILD
            </p>
            <div className="bg-primary/[0.4] h-px w-10" />
          </div>

          {/* Heading */}
          {/* Inline style required: gradient text with vendor prefixes */}
          <motion.h2
            className="font-heading mb-4 text-[52px] leading-[1.1] font-extrabold"
            style={{
              background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            End-to-End AI Systems
          </motion.h2>

          {/* Subtext */}
          <motion.p
            className="mx-auto max-w-[520px] font-sans text-[18px] leading-[1.7] font-normal text-[#6B7A99]"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            Not tools. Not add-ons. Complete intelligent ecosystems.
          </motion.p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-7 md:grid-cols-2">
          {services.map((service, idx) => (
            <ServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

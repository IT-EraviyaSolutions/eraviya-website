import { useState } from "react"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"
import { Sun, Layers, LayoutGrid, Mic, Check, Webhook, Cpu, Cloud } from "lucide-react"
import { useBreakpoint } from "../../hooks/useBreakpoint"
import {
  SiPython,
  SiTensorflow,
  SiAmazon,
  SiPostgresql,
  SiReact,
  SiOpenai,
  SiMongodb,
  SiN8N,
  SiTwilio,
  SiDocker,
  SiRedis,
  SiNodedotjs,
} from "react-icons/si"

// Tech Icons Map
const TECH_ICONS: Record<string, { icon: React.ReactNode; color: string }> = {
  Python: { icon: <SiPython />, color: "#3776AB" },
  TensorFlow: { icon: <SiTensorflow />, color: "#FF6F00" },
  AWS: { icon: <SiAmazon />, color: "#FF9900" },
  PostgreSQL: { icon: <SiPostgresql />, color: "#4169E1" },
  React: { icon: <SiReact />, color: "#61DAFB" },
  OpenAI: { icon: <SiOpenai />, color: "#10A37F" },
  MongoDB: { icon: <SiMongodb />, color: "#47A248" },
  n8n: { icon: <SiN8N />, color: "#EA4B71" },
  Twilio: { icon: <SiTwilio />, color: "#F22F46" },
  "Node.js": { icon: <SiNodedotjs />, color: "#339933" },
  Docker: { icon: <SiDocker />, color: "#2496ED" },
  Redis: { icon: <SiRedis />, color: "#DC382D" },
  "REST APIs": { icon: <Webhook size={14} />, color: "#0099D9" },
  Webhooks: { icon: <Webhook size={14} />, color: "#0099D9" },
  "CRM APIs": { icon: <Cpu size={14} />, color: "#6B7A99" },
  RPA: { icon: <Cpu size={14} />, color: "#6B7A99" },
  Zapier: { icon: <Cloud size={14} />, color: "#FF4A00" },
  Vapi: { icon: <Cloud size={14} />, color: "#0099D9" },
}

// Tech Badge Component
interface TechBadgeProps {
  name: string
}

function TechBadge({ name }: TechBadgeProps) {
  const tech = TECH_ICONS[name]

  return (
    <div
      className="bg-background border-border inline-flex cursor-default items-center gap-[7px] rounded-[50px] border px-[14px] py-[7px] shadow-[0_1px_4px_rgba(27,42,107,0.06)] transition-all duration-[220ms] ease-in-out hover:-translate-y-[-2px]"
      // Dynamic hover effect with tech-specific color - kept inline for tech-specific brand color
      style={tech?.color ? ({ "--tech-color": tech.color } as React.CSSProperties) : undefined}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        const color = (el.style.getPropertyValue("--tech-color") as string) || "#0099D9"
        el.style.borderColor = color
        el.style.boxShadow = `0 4px 16px ${color}26`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.borderColor = ""
        el.style.boxShadow = ""
      }}
    >
      {/* Icon */}
      {tech && (
        <span
          className="flex flex-shrink-0 items-center leading-none"
          style={{ color: tech.color, fontSize: "15px" }}
        >
          {tech.icon}
        </span>
      )}

      {/* Name */}
      <span className="text-secondary font-sans text-[13px] font-medium whitespace-nowrap">
        {name}
      </span>
    </div>
  )
}

const services = [
  {
    id: 1,
    icon: Sun,
    tag: "ADAPTIVE AI",
    title: "AI-Powered Applications",
    description:
      "We build intelligent applications that perceive context, learn from usage patterns, and continuously improve. From smart recommendation engines to predictive analytics dashboards — every application delivers measurable impact.",
    features: [
      "Custom ML model training and integration",
      "Real-time inference and adaptive decision engines",
      "Seamless integration with existing enterprise systems",
      "Explainable AI with human-readable audit trails",
    ],
    chips: ["Real-time Processing", "Auto-scaling", "Explainable AI"],
    gradient: "linear-gradient(135deg, #0d3d6b, #0099D9)",
  },
  {
    id: 2,
    icon: Layers,
    tag: "WORKFLOW INTELLIGENCE",
    title: "Process Automation",
    description:
      "We map, digitize, and automate complex operational workflows — including the edge cases that break traditional automation. Our systems handle exceptions, escalate intelligently, and give full visibility at every step.",
    features: [
      "End-to-end workflow mapping and gap analysis",
      "Intelligent exception handling and escalation routing",
      "RPA integration with AI decision layers on top",
      "Real-time monitoring dashboards and SLA tracking",
    ],
    chips: ["Exception Handling", "SLA Tracking", "Full Audit Log"],
    gradient: "linear-gradient(135deg, #0d2150, #1B6FA8)",
  },
  {
    id: 3,
    icon: LayoutGrid,
    tag: "SCALABLE INFRASTRUCTURE",
    title: "Custom SaaS Platforms",
    description:
      "We architect and build cloud-native SaaS products from the ground up — multi-tenant, auto-scaling, and built for enterprise reliability. Whether you need a client-facing portal or a market-ready product, we build it right.",
    features: [
      "Multi-tenant architecture with role-based access control",
      "Auto-scaling cloud infrastructure (AWS / GCP / Azure)",
      "Full-stack: React frontend + Node/Python backend",
      "CI/CD pipelines and zero-downtime deploys",
    ],
    chips: ["Multi-tenant", "Auto-scaling", "Zero Downtime"],
    gradient: "linear-gradient(135deg, #0a2440, #00C4FF)",
  },
  {
    id: 4,
    icon: Mic,
    tag: "24/7 AUTONOMOUS OPS",
    title: "Intelligent Voice Agents",
    description:
      "Our AI voice agents handle inbound and outbound calls with natural conversational intelligence — qualifying leads, answering queries, scheduling appointments, and escalating to humans only when truly needed. Available 24/7.",
    features: [
      "Natural language understanding with context memory",
      "CRM integration for live lead qualification and handoff",
      "Configurable escalation triggers and live agent transfer",
      "Full call transcription, analytics, and performance dashboards",
    ],
    chips: ["24/7 Coverage", "CRM Sync", "Live Transcription"],
    gradient: "linear-gradient(135deg, #1B2A6B, #0d3d6b)",
  },
]

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const navigate = useNavigate()
  const Icon = service.icon
  const isVisualLeft = index % 2 === 0
  const breakpoint = useBreakpoint()

  return (
    <motion.div
      className={`bg-background border-border overflow-hidden rounded-3xl border transition-all duration-300 ease-out ${
        isHovered
          ? "shadow-[0_16px_48px_rgba(27,42,107,0.12)]"
          : "shadow-[0_4px_24px_rgba(27,42,107,0.07)]"
      } ${breakpoint === "mobile" ? "flex flex-col" : "grid grid-cols-2"} ${
        breakpoint !== "mobile" ? "md:min-h-[420px]" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      {/* Visual Panel */}
      <div
        // Gradient background and order property kept inline - unique per service and dynamic positioning
        style={{
          background: service.gradient,
          order: breakpoint === "mobile" ? 0 : isVisualLeft ? 0 : 1,
        }}
        className={`relative flex flex-col items-center justify-center gap-6 overflow-hidden ${
          breakpoint === "mobile" ? "h-[220px] w-full rounded-t-3xl px-5 py-9" : "w-auto p-12"
        }`}
      >
        {/* Icon with glow */}
        <div className="relative z-10">
          <div className="absolute top-1/2 left-1/2 h-[160px] w-[160px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10),transparent)]" />
          <Icon className="h-20 w-20 text-white/90" strokeWidth={2} />
        </div>

        {/* Floating metric cards based on service ID */}
        {service.id === 1 && breakpoint !== "mobile" && (
          <>
            {/* Card A — top-left */}
            <div className="pointer-events-none absolute top-[15%] left-[10%] z-20 flex animate-[panelCardFloat1_2.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-3 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]">
              <span className="font-heading text-[15px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                97%
              </span>
              <span className="font-sans text-[9px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Model Accuracy
              </span>
            </div>

            {/* Card B — bottom-right */}
            <div
              className="pointer-events-none absolute right-[10%] bottom-[18%] z-20 flex animate-[panelCardFloat2_6s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.8s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                &lt; 50ms
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Inference Time
              </span>
            </div>

            {/* Card C — middle-left */}
            <div
              className="pointer-events-none absolute top-[48%] left-[8%] z-20 flex animate-[panelCardFloat3_4.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                24/7
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Live Monitoring
              </span>
            </div>
          </>
        )}

        {service.id === 2 && breakpoint !== "mobile" && (
          <>
            {/* Card A — top-right */}
            <div
              className="pointer-events-none absolute top-[14%] right-[8%] z-20 flex animate-[panelCardFloat2_5.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.2s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                85%
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Manual Work Saved
              </span>
            </div>

            {/* Card B — bottom-left */}
            <div
              className="pointer-events-none absolute bottom-[16%] left-[8%] z-20 flex animate-[panelCardFloat1_6.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "1s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                0
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Missed Escalations
              </span>
            </div>

            {/* Card C — top-left */}
            <div
              className="pointer-events-none absolute top-[42%] left-[10%] z-20 flex animate-[panelCardFloat3_5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.5s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                Real-time
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                SLA Tracking
              </span>
            </div>
          </>
        )}

        {service.id === 3 && breakpoint !== "mobile" && (
          <>
            {/* Card A — top-left */}
            <div className="pointer-events-none absolute top-[12%] left-[8%] z-20 flex animate-[panelCardFloat1_6s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]">
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                99.9%
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Uptime SLA
              </span>
            </div>

            {/* Card B — bottom-right */}
            <div
              className="pointer-events-none absolute right-[8%] bottom-[14%] z-20 flex animate-[panelCardFloat2_5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.7s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                Auto
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Scaling Infra
              </span>
            </div>

            {/* Card C — middle-right */}
            <div
              className="pointer-events-none absolute top-[46%] right-[10%] z-20 flex animate-[panelCardFloat3_7s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                0
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Downtime Deploys
              </span>
            </div>
          </>
        )}

        {service.id === 4 && breakpoint !== "mobile" && (
          <>
            {/* Card A — top-right */}
            <div className="pointer-events-none absolute top-[15%] right-[8%] z-20 flex animate-[panelCardFloat2_5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]">
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                24/7
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Always Available
              </span>
            </div>

            {/* Card B — bottom-left */}
            <div
              className="pointer-events-none absolute bottom-[16%] left-[8%] z-20 flex animate-[panelCardFloat1_6s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.9s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                &lt; 2s
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Response Latency
              </span>
            </div>

            {/* Card C — middle-left */}
            <div
              className="pointer-events-none absolute top-[44%] left-[8%] z-20 flex animate-[panelCardFloat3_5.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-[10px] border border-l-2 border-white/18 border-l-[#00C4FF] bg-white/10 px-[14px] py-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-[8px]"
              style={{ animationDelay: "0.4s" }}
            >
              <span className="font-heading text-[18px] leading-none font-extrabold text-white drop-shadow-[0_0_16px_rgba(0,196,255,0.35)]">
                98%
              </span>
              <span className="font-sans text-[10px] leading-none font-medium tracking-[0.3px] whitespace-nowrap text-white/60">
                Call Resolution Rate
              </span>
            </div>
          </>
        )}
      </div>

      {/* Text Panel */}
      <div
        className={`flex flex-col justify-center ${
          breakpoint === "mobile" ? "rounded-b-3xl px-5 py-7" : "px-[52px] py-12"
        }`}
      >
        {/* Tag */}
        <div className="bg-primary/[0.08] border-primary/[0.20] mb-[14px] inline-block w-fit rounded-[50px] border px-[14px] py-1">
          <span className="text-primary font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2.5px] uppercase">
            {service.tag}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-secondary mb-4 text-[30px] font-extrabold">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-7 font-sans text-[17px] leading-[1.75]">
          {service.description}
        </p>

        {/* Features List */}
        <div className="mb-6">
          {service.features.map((feature) => (
            <div key={feature} className="mb-3 flex items-start gap-3">
              <div className="bg-primary/10 flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full">
                <Check className="text-primary h-3 w-3" strokeWidth={3} />
              </div>
              <span className="text-foreground font-sans text-[15px] font-medium">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => navigate("/contact")}
          className={`from-primary to-secondary relative mt-8 inline-flex cursor-pointer items-center justify-center gap-[10px] overflow-hidden rounded-[10px] border-none bg-gradient-to-br px-8 py-[14px] font-sans text-[15px] font-semibold text-white shadow-[0_4px_16px_rgba(0,153,217,0.25)] transition-all duration-[280ms] ease-in-out ${
            breakpoint === "mobile" ? "w-full" : "w-auto"
          }`}
          // Dynamic hover effects - kept inline for complex gradient/shadow interactions
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.background = "linear-gradient(135deg, #00AAEE, #1B2A6B)"
            el.style.boxShadow = "0 8px 32px rgba(0,153,217,0.45), 0 2px 8px rgba(27,42,107,0.20)"
            const svg = el.querySelector(".arrow-icon") as HTMLElement
            if (svg) svg.style.transform = "translateX(5px)"
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.background = ""
            el.style.boxShadow = ""
            const svg = el.querySelector(".arrow-icon") as HTMLElement
            if (svg) svg.style.transform = ""
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,153,217,0.20)"
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,153,217,0.45)"
          }}
        >
          <span>Get a Custom Quote</span>
          <svg
            className="arrow-icon block transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </motion.div>
  )
}

export function ServiceDetailCards() {
  return (
    <>
      {/* CSS Keyframes for panel metric cards - kept inline as custom animations are easier to manage here */}
      <style>
        {`
          @keyframes panelCardFloat1 {
            0%   { transform: translateY(0px); }
            50%  { transform: translateY(-7px); }
            100% { transform: translateY(0px); }
          }

          @keyframes panelCardFloat2 {
            0%   { transform: translateY(0px); }
            50%  { transform: translateY(-9px); }
            100% { transform: translateY(0px); }
          }

          @keyframes panelCardFloat3 {
            0%   { transform: translateY(0px); }
            50%  { transform: translateY(-6px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>

      <section className="bg-[rgba(255, 255, 255, 0.60)] px-[7%] py-[110px]">
        <div className="mx-auto max-w-[1100px]">
          {/* Section Header */}
          <div className="mb-20 text-center">
            <p className="text-primary mb-4 font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] uppercase">
              WHAT WE BUILD
            </p>
            <h2 className="font-heading text-secondary mb-4 text-[42px] font-extrabold">
              Complete Service Offerings
            </h2>
            <p className="text-muted-foreground font-sans text-[18px]">
              Each service is a complete discipline — not a feature list.
            </p>
          </div>

          {/* Service Cards */}
          <div className="flex flex-col gap-10">
            {services.map((service, idx) => (
              <div key={service.id} id={`service-${service.id}`}>
                <ServiceCard service={service} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

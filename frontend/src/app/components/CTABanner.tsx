import { useNavigate } from "react-router-dom"
import { useBreakpoint } from "../hooks/useBreakpoint"

export function CTABanner() {
  const navigate = useNavigate()
  const bp = useBreakpoint()

  return (
    <>
      {/* Keyframe Animations */}
      <style>
        {`
          @keyframes orbFloat1 {
            0%   { transform: translate(0px, 0px) scale(1); }
            33%  { transform: translate(30px, -20px) scale(1.05); }
            66%  { transform: translate(-15px, 25px) scale(0.97); }
            100% { transform: translate(0px, 0px) scale(1); }
          }

          @keyframes orbFloat2 {
            0%   { transform: translate(0px, 0px) scale(1); }
            40%  { transform: translate(-25px, 30px) scale(1.08); }
            70%  { transform: translate(20px, -15px) scale(0.95); }
            100% { transform: translate(0px, 0px) scale(1); }
          }

          @keyframes orbFloat3 {
            0%   { transform: translate(0px, 0px) scale(1); }
            50%  { transform: translate(20px, 20px) scale(1.04); }
            100% { transform: translate(0px, 0px) scale(1); }
          }

          @keyframes shimmer {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }

          @keyframes cardFloat1 {
            0%   { transform: translateY(0px) rotate(-2deg); }
            50%  { transform: translateY(-10px) rotate(-2deg); }
            100% { transform: translateY(0px) rotate(-2deg); }
          }

          @keyframes cardFloat2 {
            0%   { transform: translateY(0px) rotate(2deg); }
            50%  { transform: translateY(-12px) rotate(2deg); }
            100% { transform: translateY(0px) rotate(2deg); }
          }

          @keyframes cardFloat3 {
            0%   { transform: translateY(0px) rotate(-1.5deg); }
            50%  { transform: translateY(-8px) rotate(-1.5deg); }
            100% { transform: translateY(0px) rotate(-1.5deg); }
          }

          @keyframes cardFloat4 {
            0%   { transform: translateY(0px) rotate(3deg); }
            50%  { transform: translateY(-14px) rotate(3deg); }
            100% { transform: translateY(0px) rotate(3deg); }
          }
        `}
      </style>

      {/* CTA section - data-canvas="hidden" prevents particle canvas from rendering */}
      <section
        data-canvas="hidden"
        className="relative z-10 overflow-hidden px-[7%] py-[110px] text-center"
        // Complex gradient kept inline - multi-stop gradient
        style={{ background: "linear-gradient(135deg, #0d2150 0%, #0d2150 40%, #1B2A6B 100%)" }}
      >
        {/* ── LAYER 2 — DECORATIVE PATTERNS ── */}

        {/* Dot grid pattern */}
        {/* Radial gradient pattern kept inline - custom dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Top edge glow line */}
        {/* Multi-stop gradient kept inline - complex gradient */}
        <div
          className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,196,255,0.60) 30%, rgba(255,255,255,0.90) 50%, rgba(0,196,255,0.60) 70%, transparent 100%)",
          }}
        />

        {/* Bottom edge glow line */}
        {/* Multi-stop gradient kept inline - complex gradient */}
        <div
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,153,217,0.40) 30%, rgba(0,196,255,0.70) 50%, rgba(0,153,217,0.40) 70%, transparent 100%)",
          }}
        />

        {/* ── LAYER 3 — ANIMATED FLOATING ORBS ── */}

        {/* Orb 1 — Large bright blue, top-left */}
        {/* Radial gradient kept inline - complex radial gradient */}
        <div
          className="pointer-events-none absolute top-[-60px] left-[-100px] z-30 h-[240px] w-[240px] animate-[orbFloat1_5s_ease-in-out_infinite] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,153,217,0.06) 0%, rgba(0,153,217,0.02) 50%, transparent 70%)",
          }}
        />

        {/* Orb 2 — Cyan accent, center-right */}
        {/* Radial gradient kept inline - complex radial gradient */}
        <div
          className="pointer-events-none absolute top-[-40px] right-[-80px] z-30 h-[480px] w-[480px] animate-[orbFloat2_6s_ease-in-out_infinite] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,196,255,0.12) 0%, rgba(0,196,255,0.05) 45%, transparent 70%)",
          }}
        />

        {/* Orb 3 — Deep navy, bottom-center */}
        {/* Radial gradient kept inline - complex radial gradient */}
        <div
          className="pointer-events-none absolute bottom-[-120px] left-[35%] z-30 h-[400px] w-[400px] animate-[orbFloat3_4.5s_ease-in-out_infinite] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(27,42,107,0.50) 0%, rgba(27,42,107,0.20) 50%, transparent 70%)",
          }}
        />

        {/* ── FLOATING METRIC CARDS ── */}

        {/* Card 1 — Top Left */}
        {bp !== "mobile" && (
          <div className="pointer-events-none absolute top-[22%] left-[6%] z-40 flex animate-[cardFloat1_2.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-lg border border-l-2 border-white/[0.15] border-l-[#00C4FF] bg-white/[0.08] px-[13px] py-[9px] shadow-[0_4px_16px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[12px]">
            <span className="font-heading inline-block text-[16px] leading-none font-extrabold text-white drop-shadow-[0_0_20px_rgba(0,196,255,0.4)]">
              {" "}
              73%
            </span>
            <span className="font-sans text-[10px] leading-none font-medium tracking-[0.5px] text-white/60">
              Faster Processing
            </span>
          </div>
        )}

        {/* Card 2 — Top Right */}
        {bp !== "mobile" && (
          <div
            className="pointer-events-none absolute top-[18%] right-[6%] z-40 flex animate-[cardFloat2_3s_ease-in-out_infinite] flex-col gap-[3px] rounded-lg border border-l-2 border-white/[0.15] border-l-[#00C4FF] bg-white/[0.08] px-[13px] py-[9px] shadow-[0_4px_16px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[12px]"
            style={{ animationDelay: "1s" }}
          >
            <span className="font-heading text-[16px] leading-none font-extrabold text-white drop-shadow-[0_0_20px_rgba(0,196,255,0.4)]">
              3×
            </span>
            <span className="font-sans text-[10px] leading-none font-medium tracking-[0.5px] text-white/60">
              Lead Conversion
            </span>
          </div>
        )}

        {/* Card 3 — Bottom Left */}
        {bp !== "mobile" && (
          <div
            className="pointer-events-none absolute bottom-[22%] left-[7%] z-40 flex animate-[cardFloat3_3.5s_ease-in-out_infinite] flex-col gap-[3px] rounded-lg border border-l-2 border-white/[0.15] border-l-[#00C4FF] bg-white/[0.08] px-[13px] py-[9px] shadow-[0_4px_16px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[12px]"
            style={{ animationDelay: "0.5s" }}
          >
            <span className="font-heading text-[16px] leading-none font-extrabold text-white drop-shadow-[0_0_20px_rgba(0,196,255,0.4)]">
              99.9%
            </span>
            <span className="font-sans text-[10px] leading-none font-medium tracking-[0.5px] text-white/60">
              Uptime SLA
            </span>
          </div>
        )}

        {/* Card 4 — Bottom Right */}
        {bp !== "mobile" && (
          <div
            className="pointer-events-none absolute right-[7%] bottom-[20%] z-40 flex animate-[cardFloat4_2.75s_ease-in-out_infinite] flex-col gap-[3px] rounded-lg border border-l-2 border-white/[0.15] border-l-[#00C4FF] bg-white/[0.08] px-[13px] py-[9px] shadow-[0_4px_16px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[12px]"
            style={{ animationDelay: "1.5s" }}
          >
            <span className="font-heading text-[16px] leading-none font-extrabold text-white drop-shadow-[0_0_20px_rgba(0,196,255,0.4)]">
              20+
            </span>
            <span className="font-sans text-[10px] leading-none font-medium tracking-[0.5px] text-white/60">
              AI Systems Built
            </span>
          </div>
        )}

        {/* ── LAYER 4 — CONTENT ── */}
        <div className="relative z-[100] mx-auto max-w-[720px]">
          {/* Top accent line */}
          {/* Gradient kept inline - 2-color gradient */}
          <div
            className="mx-auto mb-7 h-0.5 w-10 rounded-[2px]"
            style={{ background: "linear-gradient(90deg, #0099D9, #00C4FF)" }}
          />

          {/* Heading */}
          <h2 className="font-heading mb-5 text-[clamp(36px,4vw,56px)] leading-[1.1] font-extrabold text-white">
            Ready to Build Your {/* Gradient text kept inline - custom text gradient */}
            <span
              style={{
                background: "linear-gradient(90deg, #00C4FF, #ffffff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AI System?
            </span>
          </h2>

          {/* Divider ornament */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-white/[0.25]" />
            {/* Glow effect kept inline - custom shadow */}
            <div
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "#00C4FF", boxShadow: "0 0 8px rgba(0,196,255,0.60)" }}
            />
            <div className="h-px w-8 bg-white/[0.25]" />
          </div>

          {/* Subtext */}
          <p className="mx-auto mb-11 max-w-[520px] font-sans text-[18px] leading-[1.7] font-normal text-white/[0.75]">
            Let's design an intelligent ecosystem for your enterprise.
          </p>

          {/* CTA Button with shimmer */}
          <div
            className={`relative inline-block ${
              bp === "mobile" ? "mx-auto w-full max-w-[320px]" : "w-auto"
            }`}
          >
            <button
              onClick={() => navigate("/contact")}
              className="text-secondary relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[10px] border-2 border-white bg-white px-13 py-[18px] font-sans text-[16px] font-bold tracking-[0.2px] shadow-[0_4px_24px_rgba(0,0,0,0.20)] transition-all duration-[280ms] ease-out hover:-translate-y-[-3px] hover:scale-[1.03]"
              style={{ width: bp === "mobile" ? "100%" : "auto" }}
              // Dynamic hover effects kept inline - complex morphing behavior
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.background = "transparent"
                el.style.color = "white"
                el.style.boxShadow = "0 8px 40px rgba(0,0,0,0.30), 0 0 0 1px rgba(255,255,255,0.40)"
                const shimmerEl = el.querySelector(".shimmer") as HTMLElement
                if (shimmerEl) shimmerEl.style.animation = "shimmer 0.6s ease forwards"
                const svg = el.querySelector(".arrow-icon") as HTMLElement
                if (svg) svg.style.transform = "translateX(10px)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.background = ""
                el.style.color = ""
                el.style.boxShadow = ""
                el.style.transform = ""
                const shimmerEl = el.querySelector(".shimmer") as HTMLElement
                if (shimmerEl) shimmerEl.style.animation = "none"
                const svg = el.querySelector(".arrow-icon") as HTMLElement
                if (svg) svg.style.transform = ""
              }}
            >
              {/* Shimmer sweep element */}
              {/* Shimmer gradient kept inline - custom shimmer effect */}
              <span
                className="shimmer pointer-events-none absolute top-0 left-0 h-full w-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, transparent 40%, rgba(255,255,255,0.40) 50%, transparent 60%, transparent 100%)",
                  transform: "translateX(-100%)",
                }}
              />

              {/* Button text */}
              <span className="relative z-10">Start a Conversation</span>

              {/* SVG Arrow with spring easing */}
              <svg
                className="arrow-icon relative z-10 block transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Trust indicators row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {[
              "• No commitment required",
              "• Response within 24 hours",
              "• Free discovery call",
            ].map((item) => (
              <span key={item} className="font-sans text-[13px] font-medium text-white/[0.55]">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

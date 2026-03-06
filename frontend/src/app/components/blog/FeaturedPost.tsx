import { useNavigate } from "react-router-dom"
import { useBreakpoint } from "../../hooks/useBreakpoint"

export function FeaturedPost() {
  const navigate = useNavigate()
  const bp = useBreakpoint()

  return (
    // Inline styles required: responsive padding based on breakpoint
    <section
      className="bg-[rgba(255, 255, 255, 0.60)]"
      style={{
        padding: bp === "mobile" ? "52px 20px" : "80px 7% 40px",
      }}
    >
      {/* Inline styles required: responsive grid layout with non-standard column ratio */}
      <div
        className="mx-auto w-full max-w-[1200px] items-center"
        style={{
          display: bp === "mobile" ? "flex" : "grid",
          flexDirection: bp === "mobile" ? "column" : undefined,
          gridTemplateColumns: bp === "mobile" ? undefined : "1.2fr 1fr",
          gap: bp === "mobile" ? "24px" : "48px",
        }}
      >
        {/* Visual Card */}
        {/* Inline styles required: responsive dimensions and gradient background */}
        <div
          className="flex w-full items-center justify-center overflow-hidden"
          style={{
            height: bp === "mobile" ? "220px" : "400px",
            aspectRatio: bp === "mobile" ? "16 / 9" : undefined,
            maxHeight: bp === "mobile" ? "220px" : undefined,
            borderRadius: bp === "mobile" ? "16px 16px 0 0" : "20px",
            background: "linear-gradient(135deg, #0d2150, #0099D9)",
            boxShadow: "0 8px 40px rgba(27, 42, 107, 0.15)",
          }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200" className="opacity-30">
            <circle cx="50" cy="100" r="15" fill="white" opacity="0.7" />
            <circle cx="100" cy="50" r="15" fill="white" opacity="0.7" />
            <circle cx="150" cy="100" r="15" fill="white" opacity="0.7" />
            <circle cx="100" cy="150" r="15" fill="white" opacity="0.7" />
            <line x1="50" y1="100" x2="100" y2="50" stroke="white" strokeWidth="2" opacity="0.5" />
            <line x1="100" y1="50" x2="150" y2="100" stroke="white" strokeWidth="2" opacity="0.5" />
            <line x1="50" y1="100" x2="100" y2="150" stroke="white" strokeWidth="2" opacity="0.5" />
            <line
              x1="100"
              y1="150"
              x2="150"
              y2="100"
              stroke="white"
              strokeWidth="2"
              opacity="0.5"
            />
          </svg>
        </div>

        {/* Content */}
        {/* Inline styles required: responsive padding and border radius */}
        <div
          className="w-full"
          style={{
            padding: bp === "mobile" ? "28px 20px" : "0",
            borderRadius: bp === "mobile" ? "0 0 16px 16px" : "0",
          }}
        >
          {/* Pills */}
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="bg-primary/[0.10] border-primary/[0.25] text-primary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
              FEATURED
            </span>
            <span className="bg-secondary/[0.07] border-secondary/[0.15] text-secondary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
              AI STRATEGY
            </span>
          </div>

          {/* Title */}
          {/* Inline styles required: responsive font size with clamp() */}
          <h2
            className="font-heading text-secondary mb-4 leading-[1.2] font-extrabold"
            style={{
              fontSize: bp === "mobile" ? "clamp(22px, 6vw, 30px)" : "32px",
            }}
          >
            Why Most AI Projects Fail Before They Start
          </h2>

          {/* Excerpt */}
          {/* Inline styles required: responsive font size */}
          <p
            className="mb-6 font-sans leading-[1.75] text-[#6B7A99]"
            style={{
              fontSize: bp === "mobile" ? "14px" : "16px",
            }}
          >
            Most organizations invest in AI tools before solving the process problems underneath
            them. Here's the framework we use with every client to ensure AI implementation actually
            sticks.
          </p>

          {/* Author Row */}
          <div
            className={`mb-6 flex items-center ${
              bp === "mobile" ? "flex-wrap gap-2" : "flex-nowrap gap-3"
            }`}
          >
            {/* Inline style required: gradient background */}
            <div
              className="font-heading flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-extrabold text-white"
              style={{
                background: "linear-gradient(135deg, #0099D9, #1B2A6B)",
              }}
            >
              ET
            </div>
            <span className="text-secondary font-sans text-[14px] font-medium">Eraviya Team</span>
            <span className="text-[#6B7A99]">·</span>
            <span className="font-sans text-[13px] text-[#6B7A99]">December 2024</span>
            <span className="rounded-[50px] border border-[#E2E8F5] bg-[#F5F8FF] px-3 py-1 font-sans text-[12px] font-medium text-[#6B7A99]">
              8 min read
            </span>
          </div>

          {/* Button */}
          <button
            onClick={() => navigate("/blog/ai-projects-fail")}
            className={`relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[10px] px-8 py-[14px] font-sans text-[15px] font-semibold text-white transition-all duration-[280ms] ${
              bp === "mobile" ? "w-full" : "w-auto"
            }`}
            // Inline styles required: gradient background and complex box-shadow
            style={{
              background: "linear-gradient(135deg, #0099D9, #1B2A6B)",
              boxShadow: "0 4px 16px rgba(0,153,217,0.25)",
            }}
            // Inline styles below required: JS-driven hover state with complex transitions
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.background = "linear-gradient(135deg, #00AAEE, #1B2A6B)"
              el.style.boxShadow = "0 8px 32px rgba(0,153,217,0.45), 0 2px 8px rgba(27,42,107,0.20)"
              const svg = el.querySelector(".arrow-icon") as HTMLElement
              if (svg) svg.style.transform = "translateX(5px)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.background = "linear-gradient(135deg, #0099D9, #1B2A6B)"
              el.style.boxShadow = "0 4px 16px rgba(0,153,217,0.25)"
              const svg = el.querySelector(".arrow-icon") as HTMLElement
              if (svg) svg.style.transform = "translateX(0)"
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,153,217,0.20)"
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,153,217,0.45)"
            }}
          >
            {/* Button label */}
            <span>Read Article</span>

            {/* Arrow icon */}
            <svg
              className="arrow-icon block"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              // Inline style required: custom cubic-bezier easing function
              style={{
                transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

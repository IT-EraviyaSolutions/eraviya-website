import { useNavigate } from "react-router-dom"
import { Shield, Sun, Activity, Plus, Target, TrendingUp } from "lucide-react"

const industries = [
  { name: "Sales & Marketing", icon: TrendingUp },
  { name: "Insurance", icon: Shield },
  { name: "Solar Energy", icon: Sun },
  { name: "Healthcare", icon: Activity },
  { name: "Medical Services", icon: Plus },
  { name: "Tactical Defense", icon: Target },
]

export function IndustriesStrip() {
  const navigate = useNavigate()

  return (
    <section className="z-[1] bg-white/60 px-[7%] py-[80px]">
      <div className="mx-auto max-w-[900px]">
        {/* Heading */}
        <h2
          className="text-center"
          style={{
            fontFamily: "Plus Jakarta Sans, sans-serif",
            fontSize: "28px",
            fontWeight: 700,
            color: "#1B2A6B",
            marginBottom: "12px",
          }}
        >
          Industries We Serve
        </h2>

        {/* Subtext */}
        <p
          className="text-center"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "16px",
            color: "#6B7A99",
            marginBottom: "40px",
          }}
        >
          Our services are deployed across 5 verticals — each with requirements we understand
          deeply.
        </p>

        {/* Industry Chips */}
        <div className="flex flex-wrap justify-center gap-3">
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <button
                key={industry.name}
                onClick={() => navigate("/contact")}
                className="flex items-center gap-2 transition-all duration-200"
                style={{
                  background: "#F5F8FF",
                  border: "1px solid #E2E8F5",
                  borderRadius: "10px",
                  padding: "12px 24px",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(0, 153, 217, 0.08)"
                  e.currentTarget.style.borderColor = "#0099D9"
                  e.currentTarget.querySelector("span")!.style.color = "#0099D9"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#F5F8FF"
                  e.currentTarget.style.borderColor = "#E2E8F5"
                  e.currentTarget.querySelector("span")!.style.color = "#1B2A6B"
                }}
              >
                <Icon style={{ width: "20px", height: "20px", color: "#0099D9" }} />
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#1B2A6B",
                    transition: "color 200ms",
                  }}
                >
                  {industry.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

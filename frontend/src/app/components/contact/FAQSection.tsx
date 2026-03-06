import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Most projects range from 6 to 16 weeks depending on complexity. A simple automation workflow might take 4–6 weeks, while a full SaaS platform or AI application typically runs 12–16 weeks. We give a precise timeline after discovery.",
  },
  {
    question: "Do you work with companies outside your region?",
    answer:
      "Yes — we are fully remote-first and work with clients globally. Our team operates across time zones and can align to your working hours.",
  },
  {
    question: "What does the engagement look like from our side?",
    answer:
      "Typically 2–3 hours per week for stakeholder reviews and feedback sessions. We handle the heavy lifting — you stay in control without getting buried in the details.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Absolutely. We offer post-launch support retainers covering monitoring, bug fixes, performance optimization, and feature additions. Most clients stay with us long-term.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "Insurance, Solar Energy, Healthcare, Medical Services, and Tactical Defense. These are the verticals where we have the deepest domain knowledge and the strongest track record.",
  },
  {
    question: "Can you work with our existing tech stack?",
    answer:
      "Yes. We audit your existing infrastructure during discovery and design solutions that integrate cleanly — not ones that require you to tear everything down and start over.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      style={{
        background: "rgba(255, 255, 255, 0.60)",
        padding: "80px 7% 110px",
      }}
    >
      <div className="mx-auto max-w-[800px]">
        {/* Section Header */}
        <div className="mb-12 text-center">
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
            FAQ
          </p>
          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: "38px",
              fontWeight: 800,
              color: "#1B2A6B",
              marginBottom: "12px",
            }}
          >
            Common Questions
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "16px",
              color: "#6B7A99",
            }}
          >
            Everything you need to know before starting a project with us.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-2">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              style={{
                background: "#FFFFFF",
                border:
                  openIndex === idx ? "1px solid rgba(0, 153, 217, 0.30)" : "1px solid #E2E8F5",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: openIndex === idx ? "0 4px 16px rgba(0, 153, 217, 0.08)" : "none",
                transition: "all 280ms ease",
              }}
            >
              {/* Question Row */}
              <div
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                style={{
                  padding: "20px 24px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#1B2A6B",
                  }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  style={{
                    width: "20px",
                    height: "20px",
                    color: "#0099D9",
                    transition: "transform 280ms ease",
                    transform: openIndex === idx ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </div>

              {/* Answer Panel */}
              {openIndex === idx && (
                <div
                  style={{
                    padding: "0 24px 20px",
                    borderTop: "1px solid #E2E8F5",
                    paddingTop: "16px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "15px",
                      color: "#6B7A99",
                      lineHeight: 1.7,
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

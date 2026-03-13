import { motion } from "motion/react"
import { Users, TrendingUp, Lock } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Human Oversight Built In",
    description:
      "Control, accountability, and approvals where they matter most, with AI that enhances human decision-making.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Outcomes",
    description:
      "Every system we build is tied to real operational results, not vanity metrics, but genuine efficiency gains.",
  },
  {
    icon: Lock,
    title: "Security-First Architecture",
    description:
      "Enterprise-grade security engineered alongside AI performance, never bolted on as an afterthought.",
  },
]

export function WhyEraviya() {
  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden bg-[rgba(255,255,255,0.80)] px-[7%] py-[110px]"
    >
      <div className="relative mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
          {/* Left Column - Statement */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65 }}
          >
            {/* Section Label */}
            <p className="text-primary mb-6 font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] uppercase">
              WHY ERAVIYA
            </p>

            <h2 className="font-heading text-secondary mb-6 text-[clamp(36px,3.5vw,50px)] leading-[1.15] font-extrabold">
              Engineered for impact.
              <br />
              Designed for control.
            </h2>

            <p className="font-['DM_Sans',sans-serif] text-[17px] leading-[1.8] text-[#6B7A99]">
              We combine advanced AI with disciplined engineering, building secure, high-impact
              digital products at minimum cost, without compromising quality or performance.
            </p>
          </motion.div>

          {/* Right Column - Features */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={feature.title}>
                  <div className="flex gap-5 py-7">
                    {/* Icon Box */}
                    <div className="bg-primary/[0.08] border-primary/[0.15] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px] border">
                      <Icon className="text-primary h-5 w-5" style={{ strokeWidth: 2 }} />
                    </div>

                    {/* Text */}
                    <div>
                      <h3 className="font-heading text-secondary mb-1.5 text-[16px] font-bold">
                        {feature.title}
                      </h3>
                      <p className="font-['DM_Sans',sans-serif] text-[14px] leading-[1.65] text-[#6B7A99]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  {idx < features.length - 1 && <div className="h-px bg-[#E2E8F5]" />}
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

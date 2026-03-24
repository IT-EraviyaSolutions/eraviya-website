import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react"
import { Quote, Star } from "lucide-react"
import { useBreakpoint } from "../../hooks/useBreakpoint"
import { useRef, useState } from "react"

export function Testimonials() {
  const bp = useBreakpoint()
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0px", "-800px"])

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest)
  })

  const getCardStyle = (index: number) => {
    const threshold = index / 5
    return scrollProgress >= threshold
  }

  const testimonials = [
    {
      quote:
        "A pleasure to work with Eraviya Solutions. They understood the idea immediately and required zero hand-holding. The work was delivered timely, professionally, and with no complaints.",
      author: "Discord Bot for Prediction Market",
    },
    {
      quote:
        "By far, the best engineer i've ever hired up Upwork. If you need someone to build your MVP, especially if it's AI related, hire Eraviya. You won't regret it. If I ever get funding for the project he built, I plan to hire him full time. That's how good I think he is",
      author: "Full stack SaaS/AI project",
    },
    {
      quote:
        "Managed all the work and delivery quite professionally. Recommend him to hire any doubt.",
      author: "QA Notebook using LLM",
    },
    {
      quote: "Eraviya Solutions is excellent and extremely knowledgeable",
      author: "Gen AI model for DB insight",
    },
  ]

  const SectionHeader = () => (
    <motion.div
      className="mb-12 text-center md:mb-16 lg:mb-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p className="mb-4 font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] text-[#0099D9] uppercase">
        TESTIMONIALS
      </p>
      <h2 className="mb-4 bg-gradient-to-r from-[#0099D9] to-[#1B2A6B] bg-clip-text font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(32px,5vw,52px)] font-extrabold text-transparent">
        What Our Clients Say
      </h2>
    </motion.div>
  )

  // Mobile
  if (bp === "mobile") {
    return (
      <section className="bg-white px-[7%] py-[80px]">
        <div className="mx-auto max-w-[1100px]">
          <SectionHeader />
          <div className="flex flex-col gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative rounded-2xl bg-[#F5F8FF] p-6"
              >
                <Quote className="mb-3 h-6 w-6 text-[#0099D9] opacity-30" />
                <p className="mb-4 font-[Inter,sans-serif] text-[14px] leading-[1.6] text-[#1B2A6B] italic">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="mb-0.5 font-[Plus_Jakarta_Sans,sans-serif] text-[14px] font-bold text-[#1B2A6B]">
                    {testimonial.author}
                  </p>
                  <div className="flex gap-0.5 text-[#FFD700]">
                    <Star className="h-3.5 w-3.5 fill-[#FFD700]" />
                    <Star className="h-3.5 w-3.5 fill-[#FFD700]" />
                    <Star className="h-3.5 w-3.5 fill-[#FFD700]" />
                    <Star className="h-3.5 w-3.5 fill-[#FFD700]" />
                    <Star className="h-3.5 w-3.5 fill-[#FFD700]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Tablet
  if (bp === "tablet") {
    return (
      <section className="bg-white px-[7%] py-[clamp(60px,8vh,100px)]">
        <div className="mx-auto max-w-[1000px]">
          <SectionHeader />
          <div className="grid grid-cols-2 gap-[clamp(24px,3vw,32px)]">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative rounded-2xl bg-[#F5F8FF] p-7 shadow-[0_2px_16px_rgba(27,42,107,0.08)]"
              >
                <Quote className="mb-4 h-8 w-8 text-[#0099D9] opacity-25" />
                <p className="mb-5 font-[Inter,sans-serif] text-[15px] leading-[1.7] text-[#1B2A6B] italic">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="mb-1 font-[Plus_Jakarta_Sans,sans-serif] text-[16px] font-bold text-[#1B2A6B]">
                    {testimonial.author}
                  </p>
                  <div className="flex gap-0.5 text-[#FFD700]">
                    <Star className="h-4 w-4 fill-[#FFD700]" />
                    <Star className="h-4 w-4 fill-[#FFD700]" />
                    <Star className="h-4 w-4 fill-[#FFD700]" />
                    <Star className="h-4 w-4 fill-[#FFD700]" />
                    <Star className="h-4 w-4 fill-[#FFD700]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Desktop
  return (
    <section ref={containerRef} className="relative z-[1] h-[300vh] bg-white/60">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Section Title */}
        <motion.div
          className="pointer-events-none absolute top-[clamp(40px,8vh,80px)] right-[7%] left-[7%] z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-[clamp(8px,1.5vh,12px)] font-[Space_Grotesk,sans-serif] text-[clamp(10px,1.2vw,12px)] font-semibold tracking-[4px] text-[#0099D9] uppercase">
            TESTIMONIALS
          </p>
          <h2 className="bg-gradient-to-r from-[#0099D9] to-[#1B2A6B] bg-clip-text font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(28px,3.5vw,48px)] font-extrabold text-transparent">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Horizontal scrolling content */}
        <div className="absolute inset-0 flex items-center pt-[min(140px,18vh)]">
          <motion.div
            style={{ x }}
            className="flex gap-[clamp(28px,3vw,40px)] pl-[max(7%,calc(50%-180px))]"
          >
            {testimonials.map((testimonial, index) => {
              const isActive = getCardStyle(index)
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`relative w-[clamp(280px,30vw,360px)] flex-shrink-0 rounded-[24px] p-[clamp(28px,2.5vw,36px)] transition-all duration-[400ms] ease-in-out ${
                    isActive
                      ? "border-2 border-[#0099D9] shadow-[0_12px_48px_rgba(27,42,107,0.2)]"
                      : "border-2 border-[rgba(0,153,217,0.1)] shadow-[0_4px_32px_rgba(27,42,107,0.1)]"
                  } bg-gradient-to-br from-white to-[#F5F8FF]`}
                >
                  {/* Active indicator dot */}
                  <div
                    className={`absolute top-5 right-5 h-2.5 w-2.5 rounded-full transition-all duration-[400ms] ${
                      isActive ? "bg-gradient-to-br from-[#0099D9] to-[#00C4FF]" : "bg-[#E2E8F5]"
                    }`}
                  />

                  <Quote
                    className={`mb-5 h-10 w-10 transition-all duration-[400ms] ${
                      isActive ? "text-[#0099D9] opacity-40" : "text-[#1B2A6B] opacity-15"
                    }`}
                  />
                  <p className="mb-6 font-[Inter,sans-serif] text-[clamp(15px,1.1vw,16px)] leading-[1.7] text-[#1B2A6B] italic">
                    {testimonial.quote}
                  </p>
                  <div>
                    <p className="mb-1.5 font-[Plus_Jakarta_Sans,sans-serif] text-[clamp(16px,1.2vw,18px)] font-bold text-[#1B2A6B]">
                      {testimonial.author}
                    </p>
                    <div className="flex gap-1 text-[#FFD700]">
                      <Star className="h-[clamp(14px,1.1vw,16px)] w-[clamp(14px,1.1vw,16px)] fill-[#FFD700]" />
                      <Star className="h-[clamp(14px,1.1vw,16px)] w-[clamp(14px,1.1vw,16px)] fill-[#FFD700]" />
                      <Star className="h-[clamp(14px,1.1vw,16px)] w-[clamp(14px,1.1vw,16px)] fill-[#FFD700]" />
                      <Star className="h-[clamp(14px,1.1vw,16px)] w-[clamp(14px,1.1vw,16px)] fill-[#FFD700]" />
                      <Star className="h-[clamp(14px,1.1vw,16px)] w-[clamp(14px,1.1vw,16px)] fill-[#FFD700]" />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Progress dots */}
        <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-2">
          {testimonials.map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                scrollProgress >= index / (testimonials.length - 1)
                  ? "bg-[#0099D9]"
                  : "bg-[#E2E8F5]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

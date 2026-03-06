import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { VideoBackground } from "./home/video-background"

export function Hero() {
  return (
    <>
      {/* Hero section - data-canvas="hidden" prevents particle canvas from rendering */}
      <section className="relative z-10 min-h-screen w-full overflow-hidden" data-canvas="hidden">
        {/* LAYER 1: Video Background */}
        <VideoBackground />

        {/* LAYER 2: Dark Overlay for text readability */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-r from-[rgba(15,30,60,0.92)] via-[rgba(15,30,60,0.75)] to-[rgba(15,30,60,0.30)]" />

        {/* LAYER 3: Text Content */}
        <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pt-[88px] pb-6 md:px-12 md:pt-[100px] md:pb-8 lg:px-[7%] lg:pt-[72px]">
          <div className="w-full">
            <div className="max-w-full md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-[720px]">
              {/* Small Label */}
              <motion.div
                className="mb-3 flex items-center md:mb-4 lg:mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="border-l-2 border-cyan-400 pl-3 md:pl-4">
                  <span className="font-space-grotesk text-[10px] font-semibold tracking-[0.2em] text-cyan-400 uppercase md:text-[11px] md:tracking-[0.3em] lg:text-[12px]">
                    AI SOLUTIONS COMPANY
                  </span>
                </div>
              </motion.div>

              {/* Main Headlines */}
              <div className="mb-3 md:mb-4 lg:mb-6">
                <motion.h1
                  className="font-heading mb-[0.12em] text-[clamp(24px,3.5vw,64px)] leading-[1.1] font-extrabold text-white md:mb-[0.15em] md:text-[clamp(32px,4.5vw,72px)] md:leading-[1.08]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  Intelligent Systems
                </motion.h1>
                <motion.h1
                  className="font-heading mb-[0.12em] text-[clamp(24px,3.5vw,64px)] leading-[1.1] font-extrabold text-white md:mb-[0.15em] md:text-[clamp(32px,4.5vw,72px)] md:leading-[1.08]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.65 }}
                >
                  Built to Scale.
                </motion.h1>
                <motion.h1
                  className="font-heading bg-gradient-to-r from-[#0099D9] to-[#00C4FF] bg-clip-text text-[clamp(24px,3.5vw,64px)] leading-[1.1] font-extrabold text-transparent md:text-[clamp(32px,4.5vw,72px)] md:leading-[1.08]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Powered by AI.
                </motion.h1>
              </div>

              {/* Subheading */}
              <motion.p
                className="font-dm-sans mb-4 max-w-[280px] text-sm leading-[1.5] text-gray-300 md:mb-5 md:max-w-[400px] md:text-base md:leading-[1.6] lg:mb-8 lg:max-w-[500px] lg:text-[18px] lg:leading-[1.75] xl:max-w-[580px]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                From automation to intelligent voice agents. We engineer complete AI ecosystems that
                transform how enterprises operate.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col gap-2.5 sm:flex-row sm:gap-3 md:gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.15 }}
              >
                <Link
                  to="/portfolio"
                  className="font-dm-sans rounded-xl border-none bg-gradient-to-br from-cyan-500 to-[#1B2A6B] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(0,153,217,0.4)] md:px-5 md:py-2.5 md:text-[15px] lg:px-7 lg:py-3 xl:px-8 xl:py-[14px]"
                >
                  Explore Our Solutions
                </Link>
                <Link
                  to="/services"
                  className="group font-dm-sans inline-flex items-center gap-2 rounded-xl border border-white/30 bg-transparent px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:border-cyan-400 hover:bg-white/10 hover:text-cyan-400 md:px-5 md:py-2.5 md:text-[15px] lg:px-6 lg:py-3 xl:px-7 xl:py-[14px]"
                >
                  <span>How It Works</span>
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-280 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

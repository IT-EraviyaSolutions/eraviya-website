import { Mail, Globe, Clock, Linkedin, Twitter, Github } from "lucide-react"
import { ContactForm } from "./ContactForm"

export function ContactSection() {
  return (
    <section id="contact-form" className="bg-[rgba(255, 255, 255, 0.60)] px-[7%] pt-20 pb-[110px]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* LEFT - Form */}
          <ContactForm />

          {/* RIGHT - Info */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 font-['Plus_Jakarta_Sans'] text-[22px] font-bold text-[#1B2A6B]">
              Other Ways to Connect
            </h3>

            {/* Info Cards */}
            <div className="mb-6 space-y-3">
              <div className="border-border flex items-center gap-4 rounded-[16px] border bg-[#F5F8FF] px-6 py-5">
                <div className="bg-primary/[0.10] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px]">
                  <Mail className="text-primary h-5 w-5" />
                </div>
                <div>
                  <p className="text-muted-foreground font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
                    SEND A MESSAGE
                  </p>
                  <p className="text-secondary font-sans text-[15px] font-medium">
                    hello@eraviya.com
                  </p>
                </div>
              </div>

              <div className="border-border flex items-center gap-4 rounded-[16px] border bg-[#F5F8FF] px-6 py-5">
                <div className="bg-primary/[0.10] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px]">
                  <Globe className="text-primary h-5 w-5" />
                </div>
                <div>
                  <p className="text-muted-foreground font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
                    AVAILABILITY
                  </p>
                  <p className="text-secondary font-sans text-[15px] font-medium">
                    Global · Remote-First
                  </p>
                </div>
              </div>

              <div className="border-border flex items-center gap-4 rounded-[16px] border bg-[#F5F8FF] px-6 py-5">
                <div className="bg-primary/[0.10] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px]">
                  <Clock className="text-primary h-5 w-5" />
                </div>
                <div>
                  <p className="text-muted-foreground font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
                    RESPONSE TIME
                  </p>
                  <p className="text-secondary font-sans text-[15px] font-medium">
                    Within 1 Business Day
                  </p>
                </div>
              </div>
            </div>

            {/* Calendar Placeholder */}
            <div className="border-border mb-6 rounded-[16px] border border-dashed bg-white px-8 py-8 text-center">
              <h4 className="font-heading text-secondary mb-2 text-[18px] font-bold">
                Or Book a Call Directly
              </h4>
              <p className="text-muted-foreground mb-5 font-sans text-[14px]">
                Schedule a free 30-minute discovery call.
              </p>
              <button className="border-primary text-primary cursor-pointer rounded-[10px] border bg-transparent px-7 py-3 font-sans text-[14px] font-semibold">
                Book a Meeting →
              </button>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-muted-foreground mb-3 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
                FOLLOW US
              </p>
              <div className="flex gap-3">
                <button className="border-border flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border bg-[#F5F8FF]">
                  <Linkedin className="text-muted-foreground h-[18px] w-[18px]" />
                </button>
                <button className="border-border flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border bg-[#F5F8FF]">
                  <Twitter className="text-muted-foreground h-[18px] w-[18px]" />
                </button>
                <button className="border-border flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border bg-[#F5F8FF]">
                  <Github className="text-muted-foreground h-[18px] w-[18px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

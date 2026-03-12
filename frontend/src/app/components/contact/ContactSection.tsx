import { Mail, Globe, Clock, Linkedin, Github, Instagram, Facebook, ArrowRight } from "lucide-react"
import { ContactForm } from "./ContactForm"
import { useBreakpoint } from "@/app/hooks/useBreakpoint"

export function ContactSection() {
  const bp = useBreakpoint()

  return (
    <section id="contact-form" className="z-[1] bg-white/60 px-[7%] pt-20 pb-[110px]">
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
                    info@eraviyasolutions.com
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
            <div className="border-border mb-6 flex items-center gap-4 rounded-[16px] border bg-[#F5F8FF] px-6 py-5">
              <div className="bg-primary/[0.10] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px]">
                <Clock className="text-primary h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-muted-foreground font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
                  SCHEDULE A CALL
                </p>
                <p className="text-secondary font-sans text-[15px] font-medium">
                  Free 30-minute discovery call
                </p>
              </div>
              <button className="border-primary text-primary hover:bg-primary group flex cursor-pointer items-center gap-1 rounded-[10px] border bg-transparent px-5 py-2 font-sans text-[13px] font-semibold transition-all duration-[250ms] ease-out hover:text-white">
                Book
                <ArrowRight
                  size={16}
                  className="transition-transform duration-[250ms] ease-out group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Social Links */}
            <div className="border-border rounded-[16px] border bg-[#F5F8FF] px-6 py-5">
              <p className="text-muted-foreground mb-4 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
                FOLLOW US
              </p>
              <div className={`flex gap-2 ${bp === "mobile" ? "justify-center" : "justify-start"}`}>
                {[
                  {
                    icon: <Linkedin size={18} />,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/company/eraviya-solutions",
                    color: "#0077B5",
                  },
                  {
                    icon: <Instagram size={18} />,
                    label: "Instagram",
                    href: "https://instagram.com/eraviyasolutions",
                    color: "#0077B5",
                  },
                  {
                    icon: <Facebook size={18} />,
                    label: "Facebook",
                    href: "https://www.facebook.com/share/1HNDFUwZbs/",
                    color: "#1877F2",
                  },
                  {
                    icon: <Github size={18} />,
                    label: "GitHub",
                    href: "https://github.com/Eraviya-Solutions",
                    color: "#0077B5",
                  },
                  {
                    icon: <Mail size={18} />,
                    label: "Email",
                    href: "mailto:info@eraviyasolutions.com",
                    color: "#0077B5",
                  },
                ].map(({ icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === "Email" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group border-primary/10 bg-primary/5 text-primary relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-[12px] border no-underline transition-all duration-[300ms] ease-out hover:-translate-y-[-3px] hover:scale-105"
                    // Brand-specific hover effects
                    onMouseEnter={(e) => {
                      const el = e.currentTarget
                      el.style.background = color
                      el.style.borderColor = "transparent"
                      el.style.boxShadow = `0 8px 24px ${color}59, 0 4px 12px ${color}33`
                      const svg = el.querySelector("svg")
                      if (svg) svg.style.color = "#FFFFFF"
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget
                      el.style.background = ""
                      el.style.borderColor = ""
                      el.style.boxShadow = ""
                      const svg = el.querySelector("svg")
                      if (svg) svg.style.color = ""
                    }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

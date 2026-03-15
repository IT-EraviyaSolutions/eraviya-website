import darkLogo from "@/assets/eraviya-logo-white.webp"
import letterMarkLogo from "@/assets/eraviyaLogoLetterMark.webp"
import { Clock, Github, Linkedin, Mail, MapPin, Phone, Instagram, Facebook } from "lucide-react"
import { Link } from "react-router-dom"
import { useBreakpoint } from "../hooks/useBreakpoint"

export function Footer() {
  const bp = useBreakpoint()

  return (
    <>
      {/* Footer section - data-canvas="hidden" prevents particle canvas from rendering */}
      <footer
        data-canvas="hidden"
        // Custom background color kept inline - not in theme
        className="relative z-[2] overflow-hidden"
        style={{ background: "#0D1B3E" }}
      >
        {/* ── DECORATIVE LAYER ── */}

        {/* Top accent line */}
        {/* Complex gradient kept inline - multi-stop gradient */}
        <div
          className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,153,217,0.60) 20%, rgba(0,196,255,1.00) 50%, rgba(0,153,217,0.60) 80%, transparent 100%)",
          }}
        />

        {/* Blue glow — top left */}
        {/* Radial gradient kept inline - complex radial gradient */}
        <div
          className="pointer-events-none absolute z-0"
          style={{
            top: "-120px",
            left: "-80px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,153,217,0.10) 0%, rgba(0,153,217,0.04) 40%, transparent 70%)",
          }}
        />

        {/* Cyan glow — bottom right */}
        {/* Radial gradient kept inline - complex radial gradient */}
        <div
          className="pointer-events-none absolute z-0"
          style={{
            bottom: "-100px",
            right: "-60px",
            width: "480px",
            height: "480px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,196,255,0.07) 0%, rgba(27,42,107,0.12) 40%, transparent 70%)",
          }}
        />

        {/* Dot grid pattern */}
        {/* Radial gradient background kept inline - custom dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Watermark brand letter */}
        <img
          src={letterMarkLogo}
          alt=""
          className={`pointer-events-none absolute bottom-1/2 left-1/2 z-0 h-auto w-[88%] max-w-[1200px] -translate-x-1/2 translate-y-1/2 object-contain opacity-[0.04] blur-[2px] select-none ${
            bp === "mobile" ? "hidden" : "block"
          }`}
        />

        {/* ── CONTENT LAYER ── */}
        <div
          className={`relative z-[2] ${
            bp === "mobile" ? "px-5 pt-15" : bp === "tablet" ? "px-[5%] pt-15" : "px-[7%] pt-20"
          }`}
        >
          <div
            className={`mx-auto grid max-w-[1280px] ${
              bp === "mobile"
                ? "grid-cols-1 gap-10 pb-12"
                : bp === "tablet"
                  ? "grid-cols-2 gap-12 pb-12"
                  : "grid-cols-2 gap-x-8 gap-y-12 pb-16 lg:grid-cols-3 xl:grid-cols-[2fr_0.9fr_0.8fr_0.8fr_0.9fr_1fr]"
            }`}
          >
            {/* Column 1 — Brand */}
            <div
              className={`${
                bp === "tablet" && bp !== "mobile" ? "col-span-1" : ""
              } ${bp === "mobile" ? "text-center" : "text-left"}`}
            >
              {/* Logo */}
              <div className={`mb-4 flex ${bp === "mobile" ? "justify-center" : "justify-start"}`}>
                <img
                  src={darkLogo}
                  alt="Eraviya Solutions"
                  className="block h-[30px] w-auto object-contain"
                  // mixBlendMode kept inline - not a standard Tailwind utility
                  style={{ mixBlendMode: "screen" }}
                />
              </div>

              {/* Tagline */}
              <p className="mb-8 font-sans text-[14px] leading-[1.8] font-normal text-white/[0.70]">
                Transforming industries.
                <br />
                Enabling intelligent enterprises.
                <br />
                Powered by AI.
              </p>

              {/* Social Icons */}
              <div className={`flex gap-2 ${bp === "mobile" ? "justify-center" : "justify-start"}`}>
                {[
                  {
                    icon: <Linkedin size={16} />,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/company/eraviya-solutions",
                  },
                  {
                    icon: <Instagram size={16} />,
                    label: "Instagram",
                    href: "https://instagram.com/eraviyasolutions",
                  },
                  {
                    icon: <Facebook size={16} />,
                    label: "Facebook",
                    href: "https://www.facebook.com/share/1HNDFUwZbs/",
                  },
                  {
                    icon: <Github size={16} />,
                    label: "GitHub",
                    href: "https://github.com/Eraviya-Solutions",
                  },
                  {
                    icon: <Mail size={16} />,
                    label: "Email",
                    href: "mailto:info@eraviyasolutions.com",
                  },
                ].map(({ icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === "Email" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.06] text-white/50 no-underline transition-all duration-[250ms] ease-out hover:-translate-y-[-2px]"
                    // Dynamic hover effects kept inline - complex state changes
                    onMouseEnter={(e) => {
                      const el = e.currentTarget
                      el.style.background = "rgba(0,153,217,0.20)"
                      el.style.borderColor = "rgba(0,153,217,0.40)"
                      el.style.color = "#00C4FF"
                      el.style.boxShadow = "0 4px 16px rgba(0,153,217,0.20)"
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget
                      el.style.background = ""
                      el.style.borderColor = ""
                      el.style.color = ""
                      el.style.boxShadow = ""
                    }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2 — Services */}
            <FooterColumn
              header="Services"
              links={[
                { label: "Voice Agents", to: "/services" },
                { label: "AI Sales Automation", to: "/services" },
                { label: "Process Automation", to: "/services" },
                { label: "SaaS Applications", to: "/services" },
              ]}
            />

            {/* Column 3 — Industries */}
            <FooterColumn
              header="Industries"
              links={[
                { label: "Insurance", to: "/contact" },
                { label: "Solar Energy", to: "/contact" },
                { label: "Healthcare", to: "/contact" },
                { label: "Medical Services", to: "/contact" },
                { label: "Tactical Defense", to: "/contact" },
              ]}
            />

            {/* Column 4 — Company */}
            <FooterColumn
              header="Company"
              links={[
                { label: "About", to: "/contact" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Blog", to: "/blog" },
                { label: "Careers", to: "/contact" },
                { label: "Contact", to: "/contact" },
              ]}
            />

            {/* Column 5 — Contact */}
            <FooterContactColumn />

            {/* Column 6 — Visit Us (Map) */}
            <FooterMapColumn />
          </div>

          {/* Divider glow line */}
          {/* Complex gradient kept inline - multi-stop gradient */}
          <div
            className="mx-auto h-px max-w-[1280px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 30%, rgba(0,153,217,0.25) 50%, rgba(255,255,255,0.08) 70%, transparent 100%)",
            }}
          />

          {/* Bottom bar */}
          <div
            className={`mx-auto flex max-w-[1280px] py-6 pb-8 ${
              bp === "mobile" ? "flex-col gap-3" : "flex-row"
            } items-center justify-between text-center`}
          >
            <span className="font-sans text-[13px] font-normal text-white/[0.30]">
              © 2026 Eraviya Solutions. All rights reserved.
            </span>
            {/* Text shadow kept inline - custom glow effect */}
            <span
              className="font-sans text-[13px] font-normal text-[rgba(0,196,255,0.70)] italic"
              style={{ textShadow: "0 0 20px rgba(0,196,255,0.25)" }}
            >
              Terms and Conditions Apply.
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}

// ── REUSABLE FOOTER COLUMN COMPONENT ──
function FooterColumn({
  header,
  links,
}: {
  header: string
  links: { label: string; to: string }[]
}) {
  return (
    <div>
      {/* Column header */}
      <div className="mb-6">
        <p className="mb-2 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3.5px] text-white/[0.85] uppercase">
          {header}
        </p>
        {/* Gradient underline accent */}
        {/* Gradient kept inline - 2-color gradient */}
        <div
          className="h-0.5 w-5"
          style={{ background: "linear-gradient(90deg, #0099D9, transparent)" }}
        />
      </div>

      {/* Links */}
      {links.map(({ label, to }) => (
        <Link
          key={label}
          to={to}
          className="mb-3 block pl-0 font-sans text-[14px] font-normal text-white/[0.70] no-underline transition-all duration-[220ms] ease-out hover:pl-2.5 hover:text-[#00C4FF]"
          // Dynamic padding change kept inline for hover animation
          onMouseEnter={(e) => {
            e.currentTarget.style.paddingLeft = "10px"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.paddingLeft = ""
          }}
        >
          {label}
        </Link>
      ))}
    </div>
  )
}

// ── FOOTER CONTACT COLUMN COMPONENT ──
function FooterContactColumn() {
  const contactItems = [
    {
      icon: <MapPin size={14} />,
      text: "Sahiwal, Pakistan",
      href: "https://www.google.com/maps/search/?api=1&query=Eraviya+Solutions+Sahiwal",
    },
    {
      icon: <Mail size={14} />,
      text: "info@eraviyasolutions.com",
      href: "mailto:info@eraviyasolutions.com",
    },
    { icon: <Phone size={14} />, text: "+92-370-0164091", href: "tel:+923700164091" },
    { icon: <Clock size={14} />, text: "Mon - Sat, 9am - 6pm PST" },
  ]

  return (
    <div>
      {/* Column header */}
      <div className="mb-6">
        <p className="mb-2 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3.5px] text-white/[0.85] uppercase">
          Contact
        </p>
        {/* Gradient underline accent */}
        {/* Gradient kept inline - 2-color gradient */}
        <div
          className="h-0.5 w-5"
          style={{ background: "linear-gradient(90deg, #0099D9, transparent)" }}
        />
      </div>

      {/* Contact items */}
      {contactItems.map((item, index) => (
        <div key={index} className="mb-3.5 flex items-start gap-2.5">
          <span className="mt-0.5 flex-shrink-0 text-[#00C4FF]">{item.icon}</span>
          {item.href ? (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[13px] font-normal text-white/[0.70] no-underline transition-all duration-[220ms] ease-out hover:text-[#00C4FF]"
            >
              {item.text}
            </a>
          ) : (
            <span className="font-sans text-[13px] leading-[1.6] font-normal text-white/[0.70]">
              {item.text}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

// ── FOOTER MAP COLUMN COMPONENT ──
function FooterMapColumn() {
  return (
    <div className="w-full min-w-[200px]">
      {/* Column header */}
      <div className="mb-6">
        <p className="mb-2 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3.5px] text-white/[0.85] uppercase">
          Visit Us
        </p>
        {/* Gradient underline accent */}
        {/* Gradient kept inline - 2-color gradient */}
        <div
          className="h-0.5 w-5"
          style={{ background: "linear-gradient(90deg, #0099D9, transparent)" }}
        />
      </div>

      {/* Map container */}
      <a
        href="https://www.google.com/maps/search/?api=1&query=Eraviya+Solutions+Sahiwal"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block w-full overflow-hidden rounded-[10px] border border-[rgba(0,153,217,0.25)] transition-all duration-[250ms] ease-out"
        style={{ height: "170px" }}
        // Hover glow effect
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 0 24px rgba(0,153,217,0.20)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = ""
        }}
      >
        {/* Google Maps iframe */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.0315811145683!2d73.08265967385454!3d30.661239189087425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b7814f8cf3df%3A0x81aa6d091cf1f7c0!2sEraviya%20Solutions!5e0!3m2!1sen!2s!4v1771771974804!5m2!1sen!2s"
          className="h-full w-full border-0 transition-all duration-[250ms] ease-out group-hover:blur-[0.5px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Eraviya Solutions Location"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[rgba(13,27,62,0.75)] opacity-0 transition-opacity duration-[250ms] ease-out group-hover:opacity-100">
          <button
            className="rounded-[8px] px-[14px] py-[6px] font-sans text-[12px] font-semibold text-white transition-all duration-[200ms] ease-out hover:cursor-pointer hover:bg-[rgba(0,153,217,1)]"
            style={{ background: "rgba(0,153,217,0.85)" }}
          >
            Open in Maps
          </button>
        </div>

        {/* Bottom accent line on hover */}
        <div
          className="absolute right-0 bottom-0 left-0 h-[2px] scale-x-0 transition-transform duration-[250ms] ease-out group-hover:scale-x-100"
          style={{
            background: "linear-gradient(90deg, transparent, #0099D9, transparent)",
          }}
        />
      </a>
    </div>
  )
}

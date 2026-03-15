import eraviyaLogoBW from "@/assets/eraviya-logo-white.webp"
import eraviyaLogoColored from "@/assets/eraviya-logo-colored.webp"
import { useEffect, useState, useRef } from "react"
import { Link, useLocation } from "react-router-dom"
import { useBreakpoint } from "../hooks/useBreakpoint"
import { motion } from "motion/react"

const handleGetStartedClick = (e: React.MouseEvent<HTMLAnchorElement>, currentPath: string) => {
  if (currentPath === "/contact") {
    e.preventDefault()
    const formElement = document.getElementById("contact-form")
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" })
    }
  }
}

export function Navigation() {
  const location = useLocation()
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up")
  const lastScrollYRef = useRef(0)
  const bp = useBreakpoint()

  // Scroll progress tracking with direction detection
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const progress = Math.min(currentScrollY / 80, 1)
      setScrollProgress(progress)

      // Determine scroll direction - hide navbar when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollYRef.current && currentScrollY > 100) {
        setScrollDirection("down")
      } else if (currentScrollY < lastScrollYRef.current) {
        setScrollDirection("up")
      }

      lastScrollYRef.current = currentScrollY

      // Close mobile menu on scroll
      if (mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [mobileMenuOpen])

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  // Determine if current page has gradient background hero
  const isGradientHeroPage =
    location.pathname === "/" ||
    location.pathname === "/services" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/blog" ||
    location.pathname === "/contact" ||
    location.pathname.startsWith("/portfolio/")

  // Use effective progress (pages with gradient hero transition on scroll, others stay solid)
  const effectiveProgress = isGradientHeroPage ? scrollProgress : 1

  // Computed styles based on scroll progress
  const navBg = `rgba(255, 255, 255, ${effectiveProgress * 0.95})`
  const navBlur = effectiveProgress > 0.1 ? `blur(${effectiveProgress * 20}px)` : "none"
  const navBorder = `rgba(226, 232, 245, ${effectiveProgress * 0.8})`
  const navShadow =
    effectiveProgress > 0.5 ? `0 2px 24px rgba(27,42,107,${effectiveProgress * 0.08})` : "none"

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/services" },
    { name: "Portfolio", to: "/portfolio" },
    { name: "Blog", to: "/blog" },
    { name: "Contact", to: "/contact" },
  ]

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/"
    }
    return location.pathname.startsWith(path)
  }

  // Color interpolation
  const isScrolled = effectiveProgress > 0.5
  const linkColor = isScrolled ? "#1B2A6B" : "rgba(255,255,255,0.85)"
  const linkHoverColor = isScrolled ? "#0099D9" : "white"
  const activeUnderlineColor = isScrolled ? "#0099D9" : "#00C4FF"

  // Hamburger icon color (mobile only)
  const hamburgerColor = bp === "mobile" ? (isScrolled ? "#1B2A6B" : "white") : undefined

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: scrollDirection === "down" ? "-100%" : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 right-0 left-0 z-[100] flex h-[72px] items-center justify-between"
        style={
          // Dynamic scroll-based styles - kept inline as they depend on computed scroll values
          {
            padding: bp === "mobile" ? "0 20px" : bp === "tablet" ? "0 5%" : "0 7%",
            backgroundColor: navBg,
            backdropFilter: navBlur,
            WebkitBackdropFilter: navBlur,
            borderBottom: `1px solid ${navBorder}`,
            boxShadow: navShadow,
          }
        }
      >
        {/* Logo */}
        <Link to="/" className="relative flex h-[30px] items-center no-underline">
          {/* White/inverted logo — visible on gradient backgrounds */}
          {/* Dynamic opacity kept inline - depends on scroll progress */}
          <img
            src={eraviyaLogoBW}
            alt="Eraviya Solutions"
            className="pointer-events-none absolute top-0 left-0 h-[30px] w-auto object-contain transition-opacity duration-300 ease-out"
            style={{
              opacity: !isGradientHeroPage || effectiveProgress > 0.5 ? 0 : 1,
              mixBlendMode: "screen",
            }}
          />

          {/* Full-color logo — visible on white/solid backgrounds */}
          {/* Dynamic opacity kept inline - depends on scroll progress */}
          <img
            src={eraviyaLogoColored}
            alt="Eraviya Solutions"
            className="h-[30px] w-auto object-contain transition-opacity duration-300 ease-out"
            style={{
              opacity: !isGradientHeroPage || effectiveProgress > 0.5 ? 1 : 0,
            }}
          />
        </Link>

        {/* Nav Links */}
        <div
          className={`${
            bp === "mobile" ? "hidden" : "flex"
          } items-center ${bp === "tablet" ? "gap-7" : "gap-10"}`}
        >
          {navLinks.map((link) => {
            const active = isActive(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link-animated ${active ? "active" : ""} pb-1 font-sans font-medium no-underline transition-colors duration-300 ease-out`}
                style={
                  {
                    color: linkColor,
                    fontSize: bp === "tablet" ? "13px" : "14px",
                    "--nav-underline-color": activeUnderlineColor,
                  } as React.CSSProperties
                }
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = linkHoverColor
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = linkColor
                }}
              >
                {link.name}
              </Link>
            )
          })}

          {/* Get Started Button - Morphing */}
          {/* Dynamic styles kept inline - morphing behavior based on scroll state */}
          <Link
            to="/contact"
            onClick={(e) => handleGetStartedClick(e, location.pathname)}
            className="rounded-[10px] font-sans font-semibold text-white no-underline transition-all duration-300 ease-out"
            style={{
              fontSize: bp === "tablet" ? "13px" : "14px",
              padding: bp === "tablet" ? "8px 20px" : "10px 28px",
              background: isScrolled ? "linear-gradient(135deg, #0099D9, #1B2A6B)" : "transparent",
              border: isScrolled ? "none" : "1.5px solid rgba(255,255,255,0.70)",
            }}
            onMouseEnter={(e) => {
              if (isScrolled) {
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,153,217,0.40)"
                e.currentTarget.style.transform = "scale(1.03)"
              } else {
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)"
                e.currentTarget.style.borderColor = "white"
              }
            }}
            onMouseLeave={(e) => {
              if (isScrolled) {
                e.currentTarget.style.boxShadow = "none"
                e.currentTarget.style.transform = "scale(1)"
              } else {
                e.currentTarget.style.backgroundColor = "transparent"
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.70)"
              }
            }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger Menu Icon */}
        {bp === "mobile" && (
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="z-[101] flex cursor-pointer flex-col gap-1.5 border-0 bg-transparent p-2"
            // Dynamic color kept inline - depends on scroll state
            style={{ "--hamburger-color": hamburgerColor } as React.CSSProperties}
            aria-label="Toggle menu"
          >
            <div
              className="h-0.5 w-6 transition-colors duration-300 ease-out"
              style={{ backgroundColor: hamburgerColor }}
            />
            <div
              className="h-0.5 w-6 transition-colors duration-300 ease-out"
              style={{ backgroundColor: hamburgerColor }}
            />
            <div
              className="h-0.5 w-6 transition-colors duration-300 ease-out"
              style={{ backgroundColor: hamburgerColor }}
            />
          </button>
        )}
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      {bp === "mobile" && mobileMenuOpen && (
        <div
          className="fixed top-[72px] right-0 left-0 z-[99] px-5 py-5 backdrop-blur-[20px]"
          style={{
            background: "rgba(255, 255, 255, 0.97)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid #E2E8F5",
          }}
        >
          {navLinks.map((link, index) => {
            const active = isActive(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link-animated ${active ? "active" : ""} block border-b border-[#F0F4FF] py-[14px] font-sans text-[15px] font-medium no-underline last:border-b-0`}
                style={
                  {
                    color: active ? "#0099D9" : "#1B2A6B",
                    "--nav-underline-color": "#0099D9",
                  } as React.CSSProperties
                }
              >
                {link.name}
              </Link>
            )
          })}

          {/* Mobile Get Started Button */}
          {/* Gradient kept inline - custom gradient */}
          <Link
            to="/contact"
            onClick={(e) => handleGetStartedClick(e, location.pathname)}
            className="mt-4 block rounded-[10px] py-3 text-center font-sans text-[15px] font-semibold text-white no-underline"
            style={{ background: "linear-gradient(135deg, #0099D9, #1B2A6B)" }}
          >
            Get Started
          </Link>
        </div>
      )}
    </>
  )
}

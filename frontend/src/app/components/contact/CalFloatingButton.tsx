import { useEffect, useState, useRef } from "react"
import { Clock } from "lucide-react"
import { getCalApi } from "@calcom/embed-react"

/**
 * Custom Cal.com Floating Button
 *
 * Always-visible button that changes style based on scroll position.
 * Matches navbar styling with transparent variant at top, gradient when scrolled.
 */

const CAL_LINK = import.meta.env.VITE_CAL_COM_LINK || "eraviyasolution/chat"
const NAMESPACE = "chat"

export function CalFloatingButton() {
  const [isScrolled, setIsScrolled] = useState(false)
  const calApiRef = useRef<any>(null)

  // Track scroll position for style variant changes
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Initialize Cal.com API
  useEffect(() => {
    ;(async function () {
      try {
        const cal = await getCalApi({ namespace: NAMESPACE })
        calApiRef.current = cal
      } catch (error) {
        console.error("Failed to initialize Cal.com:", error)
      }
    })()
  }, [])

  // Handle button click - open Cal.com modal
  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault()
    if (calApiRef.current) {
      // Open modal with calLink
      calApiRef.current("modal", {
        calLink: CAL_LINK,
        cssVarsPerTheme: {
          light: {
            "--cal-primary": "#0099D9",
            "--cal-brand": "#0099D9",
          },
        },
      })
    }
  }

  // Hide default Cal.com button via CSS
  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
      [data-cal-namespace="${NAMESPACE}"] { display: none !important; }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  // Morphing styles - same as navbar
  const background = isScrolled ? "linear-gradient(135deg, #0099D9, #1B2A6B)" : "transparent"

  const border = isScrolled ? "none" : "1.5px solid rgba(255,255,255,0.70)"
  const shadow = isScrolled ? "0 4px 20px rgba(0,153,217,0.40)" : "none"

  return (
    <button
      onClick={handleOpenModal}
      aria-label="Schedule a quick chat"
      className="group fixed right-6 bottom-6 z-50 inline-flex cursor-pointer items-center gap-2 rounded-[10px] font-sans text-[13px] font-semibold text-white transition-all duration-300 ease-out"
      style={{
        padding: "10px 24px",
        background,
        border,
        boxShadow: shadow,
      }}
      onMouseEnter={(e) => {
        if (isScrolled) {
          e.currentTarget.style.boxShadow = "0 6px 28px rgba(0,153,217,0.50)"
          e.currentTarget.style.transform = "scale(1.05)"
        } else {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)"
          e.currentTarget.style.borderColor = "white"
        }
      }}
      onMouseLeave={(e) => {
        if (isScrolled) {
          e.currentTarget.style.boxShadow = shadow
          e.currentTarget.style.transform = "scale(1)"
        } else {
          e.currentTarget.style.backgroundColor = "transparent"
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.70)"
        }
      }}
    >
      <Clock className="duration-250ms h-4 w-4 transition-transform group-hover:scale-110" />
      <span>Quick Chat</span>
    </button>
  )
}

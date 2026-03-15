import { useState, useEffect } from "react"

export type Breakpoint = "mobile" | "tablet" | "desktop"

const MOBILE_BREAKPOINT = 768
const TABLET_BREAKPOINT = 1024

export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("desktop")

  useEffect(() => {
    const check = () => {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        setBreakpoint("mobile")
      } else if (window.innerWidth < TABLET_BREAKPOINT) {
        setBreakpoint("tablet")
      } else {
        setBreakpoint("desktop")
      }
    }

    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return breakpoint
}

/**
 * Convenience hook that returns a boolean for mobile-only checks.
 * Uses the same breakpoint logic as useBreakpoint().
 * Prefer useBreakpoint() when you need to distinguish between tablet and desktop.
 */
export function useIsMobile(): boolean {
  const breakpoint = useBreakpoint()
  return breakpoint === "mobile"
}

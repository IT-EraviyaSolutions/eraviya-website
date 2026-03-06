import { useState, useEffect } from "react"

export type Breakpoint = "mobile" | "tablet" | "desktop"

export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("desktop")

  useEffect(() => {
    const check = () => {
      if (window.innerWidth < 768) {
        setBreakpoint("mobile")
      } else if (window.innerWidth < 1024) {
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

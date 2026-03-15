import { Clock, ArrowRight } from "lucide-react"

const CALENDAR_URL = `https://cal.com/${import.meta.env.VITE_CAL_COM_LINK || "eraviyasolution/chat"}`
interface CalEmbedProps {
  variant?: "button" | "inline"
}

/**
 * Cal.com Scheduling Embed Component
 *
 * VARIANTS:
 * - "button": Shows a card with a button that opens cal.com in a new tab (default)
 * - "inline": Embeds the cal.com booking widget directly on the page
 */
export function CalEmbed({ variant = "button" }: CalEmbedProps) {
  if (variant === "inline") {
    // Inline embed using iframe
    return (
      <div className="border-border rounded-[16px] border bg-[#F5F8FF] p-4">
        <iframe
          src={CALENDAR_URL}
          className="w-full rounded-[12px] border-0"
          style={{ minHeight: "700px", background: "white" }}
          title="Schedule a call"
          frameBorder="0"
        />
      </div>
    )
  }

  // Button variant - opens in new tab
  return (
    <div className="border-border flex items-center gap-4 rounded-[16px] border bg-[#F5F8FF] px-6 py-5">
      <div className="bg-primary/[0.10] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px]">
        <Clock className="text-primary h-5 w-5" />
      </div>
      <div className="flex-1">
        <p className="text-muted-foreground font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px] uppercase">
          SCHEDULE A CALL
        </p>
        <p className="text-secondary font-sans text-[15px] font-medium">Free discovery call</p>
      </div>
      <a
        href={CALENDAR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="border-primary text-primary hover:bg-primary group inline-flex cursor-pointer items-center gap-1 rounded-[10px] border bg-transparent px-5 py-2 font-sans text-[13px] font-semibold no-underline transition-all duration-[250ms] ease-out hover:text-white"
      >
        Quick Chat
        <ArrowRight
          size={16}
          className="transition-transform duration-[250ms] ease-out group-hover:translate-x-1"
        />
      </a>
    </div>
  )
}

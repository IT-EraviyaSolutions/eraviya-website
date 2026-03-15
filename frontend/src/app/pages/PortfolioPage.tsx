import { PortfolioHero } from "../components/portfolio/PortfolioHero"
import { PortfolioTimeline } from "../components/portfolio/PortfolioTimeline"
import { CTABanner } from "../components/CTABanner"

export function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioTimeline />
      <CTABanner />
    </>
  )
}

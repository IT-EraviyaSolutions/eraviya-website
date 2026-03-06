import { CTABanner } from "../components/CTABanner"
import { Hero } from "../components/Hero"
import { PortfolioPreview } from "../components/home/PortfolioPreview"
import { Industries } from "../components/Industries"
import { Services } from "../components/Services"
import { WhyEraviya } from "../components/WhyEraviya"

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Industries />
      <WhyEraviya />
      <PortfolioPreview />
      <CTABanner />
    </>
  )
}

import { CTABanner } from "../components/CTABanner"
import { HowWeWork } from "../components/services/HowWeWork"
import { IndustriesStrip } from "../components/services/IndustriesStrip"
import { ServiceDetailCards } from "../components/services/ServiceDetailCards"
import { ServicesHero } from "../components/services/ServicesHero"

export function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceDetailCards />
      <HowWeWork />
      <IndustriesStrip />
      <CTABanner />
    </>
  )
}

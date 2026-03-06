import { useState } from "react"
import { PortfolioHero } from "../components/portfolio/PortfolioHero"
import { FilterBar } from "../components/portfolio/FilterBar"
import { ProjectGrid } from "../components/portfolio/ProjectGrid"
import { CTABanner } from "../components/CTABanner"

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  return (
    <>
      <PortfolioHero />
      <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <ProjectGrid activeFilter={activeFilter} />
      <CTABanner />
    </>
  )
}

import { Outlet } from "react-router-dom"
import { Footer } from "./Footer"
import { GlobalParticleCanvas } from "./GlobalParticleCanvas"
import { Navigation } from "./Navigation"

/**
 * Layout wrapper for public pages.
 * Includes Navigation, Footer, and particle canvas background.
 * Pages are rendered via <Outlet />.
 */
export function PublicLayout() {
  return (
    <>
      <GlobalParticleCanvas />
      <div className="relative min-h-screen">
        <Navigation />
        <Outlet />
        <Footer />
      </div>
    </>
  )
}

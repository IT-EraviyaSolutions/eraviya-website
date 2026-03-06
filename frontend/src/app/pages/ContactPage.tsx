import { ContactHero } from "@/app/components/contact/ContactHero"
import { ContactSection } from "@/app/components/contact/ContactSection"
import { FAQSection } from "@/app/components/contact/FAQSection"

export function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <FAQSection />
    </>
  )
}

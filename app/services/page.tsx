import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ServicesDetailed } from "@/components/sections/services-detailed"
import { ServicesProcess } from "@/components/sections/services-process"
import { ServicesFaq } from "@/components/sections/services-faq"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Nos Services | ReBoosty - Agence de Marketing Digital",
  description: "Decouvrez nos services de marketing digital : SEO, publicite en ligne, branding, strategie digitale, creation de sites web et community management.",
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          badge="Nos Services"
          title="Des solutions sur mesure pour votre"
          titleHighlight="reussite digitale"
          description="Nous proposons une gamme complete de services marketing pour vous accompagner dans votre transformation digitale et atteindre vos objectifs commerciaux."
        />
        <ServicesDetailed />
        <ServicesProcess />
        <ServicesFaq />
        <CtaSection
          title="Besoin d&apos;un service"
          titleHighlight="personnalise ?"
          description="Chaque projet est unique. Contactez-nous pour discuter de vos besoins specifiques et obtenir une solution sur mesure."
        />
      </main>
      <Footer />
    </>
  )
}

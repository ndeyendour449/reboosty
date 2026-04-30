import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { PortfolioStats } from "@/components/sections/portfolio-stats"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Portfolio | ReBoosty - Nos Realisations",
  description: "Decouvrez nos realisations en marketing digital : SEO, branding, web design et social media. Des resultats concrets pour nos clients.",
}

export default function PortfolioPage() {
  return (
    <>
      <Header variant="transparent" />
      <main>
        <PageHero
          title="Notre Portfolio"
          description="Decouvrez nos projets les plus reussis et les resultats concrets que nous avons obtenus pour nos clients a travers differentes industries."
          breadcrumbs={[
            { label: "Accueil", href: "/" },
            { label: "Portfolio", href: "/portfolio" },
          ]}
        />
        <PortfolioStats />
        <PortfolioGrid />
        <CtaSection
          title="Votre projet merite le meilleur"
          description="Rejoignez nos clients satisfaits et transformez votre vision en realite."
          primaryButton={{ label: "Demarrer un projet", href: "/contact" }}
          secondaryButton={{ label: "Voir nos services", href: "/services" }}
        />
      </main>
      <Footer />
    </>
  )
}

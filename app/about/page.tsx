import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { AboutStory } from "@/components/sections/about-story"
import { AboutValues } from "@/components/sections/about-values"
import { AboutTeamFull } from "@/components/sections/about-team-full"
import { AboutStats } from "@/components/sections/about-stats"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "A propos | ReBoosty - Agence de Marketing Digital",
  description: "Decouvrez ReBoosty, votre partenaire de confiance en marketing digital. Notre histoire, nos valeurs et notre equipe d'experts passionnes.",
  openGraph: {
    title: "A propos | ReBoosty",
    description: "Decouvrez ReBoosty, votre partenaire de confiance en marketing digital.",
  },
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          badge="A propos de nous"
          title="Une agence passionnee par votre"
          titleHighlight="succes digital"
          description="Depuis plus de 10 ans, nous accompagnons les entreprises dans leur transformation digitale avec expertise, creativite et engagement."
        />
        <AboutStory />
        <AboutStats />
        <AboutValues />
        <AboutTeamFull />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}

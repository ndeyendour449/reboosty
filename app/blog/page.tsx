import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { BlogGrid } from "@/components/sections/blog-grid"
import { CtaSection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Blog | ReBoosty - Actualites Marketing Digital",
  description: "Decouvrez nos articles, conseils et tendances en marketing digital, SEO, social media et branding. Restez informe avec les experts ReBoosty.",
}

export default function BlogPage() {
  return (
    <>
      <Header variant="solid" />
      <main>
        <PageHero
          title="Notre Blog"
          description="Conseils, tendances et actualites du marketing digital par nos experts"
          breadcrumbs={[
            { label: "Accueil", href: "/" },
            { label: "Blog", href: "/blog" },
          ]}
        />
        <BlogGrid />
        <CtaSection
          title="Vous avez un projet ?"
          description="Discutons de votre strategie digitale et trouvons ensemble les meilleures solutions pour atteindre vos objectifs."
          primaryButton={{ label: "Nous contacter", href: "/contact" }}
          secondaryButton={{ label: "Nos services", href: "/services" }}
        />
      </main>
      <Footer />
    </>
  )
}

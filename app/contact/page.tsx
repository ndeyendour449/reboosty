import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ContactFullSection } from "@/components/sections/contact-full"
import { ContactMap } from "@/components/sections/contact-map"

export const metadata: Metadata = {
  title: "Contact | ReBoosty - Agence de Marketing Digital",
  description: "Contactez ReBoosty pour discuter de votre projet digital. Notre équipe d'experts est prête à vous accompagner dans votre croissance.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Contactez-nous"
          description="Une question, un projet ? Notre équipe est à votre écoute pour vous accompagner dans votre transformation digitale."
          breadcrumbs={[
            { label: "Accueil", href: "/" },
            { label: "Contact", href: "/contact" },
          ]}
        />
        <ContactFullSection />
        <ContactMap />
      </main>
      <Footer />
    </>
  )
}

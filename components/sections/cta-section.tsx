"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

interface CtaSectionProps {
  title?: string
  titleHighlight?: string
  description?: string
  primaryCta?: string
  primaryHref?: string
  secondaryCta?: string
  secondaryHref?: string
}

export function CtaSection({
  title = "Pret a booster votre",
  titleHighlight = "presence digitale ?",
  description = "Contactez-nous pour discuter de votre projet et decouvrir comment nous pouvons vous aider a atteindre vos objectifs.",
  primaryCta = "Demarrer un projet",
  primaryHref = "/contact",
  secondaryCta = "Nous appeler",
  secondaryHref = "tel:+33123456789",
}: CtaSectionProps) {
  return (
    <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {title}{" "}
            <span className="text-secondary">{titleHighlight}</span>
          </h2>
          
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-white px-8 rounded-full font-semibold group"
            >
              <Link href={primaryHref}>
                {primaryCta}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary px-8 rounded-full font-semibold"
            >
              <Link href={secondaryHref}>
                <Phone className="mr-2 w-5 h-5" />
                {secondaryCta}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

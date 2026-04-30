"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"

const highlights = [
  "Plus de 10 ans d'expérience en marketing digital",
  "Une équipe d'experts passionnés et certifiés",
  "Des résultats mesurables et un ROI optimisé",
  "Un accompagnement personnalisé et transparent",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background-alt">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image/Visual */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              {/* Main background */}
              <div className="absolute inset-0 bg-secondary rounded-2xl" />
              
              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="text-center text-white">
                  <div className="text-7xl md:text-8xl font-bold text-primary mb-4">10+</div>
                  <div className="text-xl md:text-2xl font-semibold mb-2">Années d&apos;expérience</div>
                  <div className="text-gray-400">En marketing digital</div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary rounded-2xl opacity-80" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-2xl" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-secondary">98%</div>
                  <div className="text-sm text-muted-foreground">Clients satisfaits</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              À propos de nous
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
              Votre partenaire de confiance en{" "}
              <span className="text-primary">marketing digital</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              ReBoosty est une agence de marketing digital fondée avec la mission 
              de transformer la présence en ligne des entreprises. Nous combinons 
              créativité, expertise technique et stratégie data-driven pour 
              délivrer des résultats exceptionnels.
            </p>
            
            <p className="text-muted-foreground mb-8">
              Notre approche personnalisée nous permet de comprendre vos défis 
              uniques et de créer des solutions sur mesure qui génèrent une 
              croissance réelle et mesurable.
            </p>

            {/* Highlights */}
            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary-hover text-white px-8 rounded-full font-semibold group"
            >
              <Link href="/about">
                En savoir plus
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"

const categories = ["Tous", "SEO", "Branding", "Web Design", "Social Media"]

const projects = [
  {
    id: 1,
    title: "E-commerce Fashion",
    category: "Web Design",
    description: "Refonte complète d'une boutique en ligne avec +200% de conversions",
    result: "+200% conversions",
    color: "bg-rose-500",
  },
  {
    id: 2,
    title: "StartUp Tech",
    category: "Branding",
    description: "Création d'une identité visuelle moderne pour une startup B2B",
    result: "+150% visibilité",
    color: "bg-blue-500",
  },
  {
    id: 3,
    title: "Restaurant Gastronomique",
    category: "Social Media",
    description: "Stratégie social media avec création de contenu viral",
    result: "+500% engagement",
    color: "bg-amber-500",
  },
  {
    id: 4,
    title: "Cabinet d'Avocats",
    category: "SEO",
    description: "Optimisation SEO locale avec positionnement top 3 sur les mots-clés cibles",
    result: "#1 Google Local",
    color: "bg-emerald-500",
  },
  {
    id: 5,
    title: "Agence Immobilière",
    category: "Web Design",
    description: "Site web immersif avec visite virtuelle intégrée",
    result: "+80% leads",
    color: "bg-violet-500",
  },
  {
    id: 6,
    title: "Marque de Cosmétiques",
    category: "Branding",
    description: "Rebranding complet avec nouvelle stratégie de marque",
    result: "+300% ventes",
    color: "bg-pink-500",
  },
]

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Tous")

  const filteredProjects = activeCategory === "Tous"
    ? projects
    : projects.filter(project => project.category === activeCategory)

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Notre Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Nos <span className="text-primary">réalisations</span> récentes
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez quelques-uns de nos projets les plus réussis et les 
            résultats que nous avons obtenus pour nos clients.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-white"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div className={`aspect-[4/3] ${project.color} relative`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Result Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-secondary">
                  {project.result}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-secondary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary-hover text-white rounded-full"
                  >
                    <Link href="/portfolio">
                      Voir le projet
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-sm text-primary font-medium">{project.category}</span>
                <h3 className="text-xl font-bold text-secondary mt-2 mb-3">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary-hover text-white px-8 rounded-full font-semibold group"
          >
            <Link href="/portfolio">
              Voir tous nos projets
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

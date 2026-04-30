"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink, ArrowUpRight } from "lucide-react"

const categories = ["Tous", "SEO", "Branding", "Web Design", "Social Media", "Publicite"]

const projects = [
  {
    id: 1,
    title: "E-commerce Fashion Luxe",
    client: "Maison Elegante",
    category: "Web Design",
    description: "Refonte complete d'une boutique en ligne haut de gamme avec experience utilisateur immersive et tunnel de conversion optimise.",
    challenge: "Augmenter le taux de conversion et reduire l'abandon de panier",
    results: [
      { metric: "+200%", label: "Conversions" },
      { metric: "-45%", label: "Abandon panier" },
      { metric: "+180%", label: "Panier moyen" },
    ],
    color: "from-rose-500 to-pink-600",
    tags: ["UX/UI", "E-commerce", "Performance"],
  },
  {
    id: 2,
    title: "Identite Visuelle Tech",
    client: "NovaTech Solutions",
    category: "Branding",
    description: "Creation d'une identite visuelle complete pour une startup B2B specialisee dans l'intelligence artificielle.",
    challenge: "Se differencier dans un marche technologique sature",
    results: [
      { metric: "+150%", label: "Notoriete" },
      { metric: "3x", label: "Leads qualifies" },
      { metric: "+85%", label: "Engagement" },
    ],
    color: "from-blue-500 to-indigo-600",
    tags: ["Logo", "Charte graphique", "Guidelines"],
  },
  {
    id: 3,
    title: "Campagne Virale Food",
    client: "Le Gourmet Parisien",
    category: "Social Media",
    description: "Strategie social media complete avec creation de contenu viral et collaboration avec des influenceurs gastronomiques.",
    challenge: "Rajeunir l'image de marque et attirer une nouvelle clientele",
    results: [
      { metric: "+500%", label: "Engagement" },
      { metric: "2.5M", label: "Impressions" },
      { metric: "+120%", label: "Reservations" },
    ],
    color: "from-amber-500 to-orange-600",
    tags: ["Instagram", "TikTok", "Influenceurs"],
  },
  {
    id: 4,
    title: "SEO Local Juridique",
    client: "Cabinet Martin & Associes",
    category: "SEO",
    description: "Strategie SEO locale complete avec optimisation Google Business Profile et creation de contenu juridique specialise.",
    challenge: "Dominer les recherches locales dans un secteur tres concurrentiel",
    results: [
      { metric: "#1", label: "Google Local" },
      { metric: "+340%", label: "Trafic organique" },
      { metric: "+200%", label: "Appels entrants" },
    ],
    color: "from-emerald-500 to-teal-600",
    tags: ["SEO Local", "Content", "Google Business"],
  },
  {
    id: 5,
    title: "Plateforme Immobiliere",
    client: "Prestige Immobilier",
    category: "Web Design",
    description: "Site web immersif avec visite virtuelle 360°, recherche avancee et systeme de prise de rendez-vous integre.",
    challenge: "Digitaliser l'experience de recherche immobiliere",
    results: [
      { metric: "+80%", label: "Leads" },
      { metric: "+65%", label: "Temps sur site" },
      { metric: "4.8/5", label: "Satisfaction" },
    ],
    color: "from-sky-500 to-blue-600",
    tags: ["Visite 360°", "Booking", "CRM"],
  },
  {
    id: 6,
    title: "Rebranding Cosmetiques",
    client: "Beaute Pure",
    category: "Branding",
    description: "Repositionnement de marque complet vers le luxe accessible avec nouvelle identite visuelle et packaging premium.",
    challenge: "Monter en gamme tout en conservant la base client existante",
    results: [
      { metric: "+300%", label: "Ventes" },
      { metric: "+250%", label: "Prix moyen" },
      { metric: "95%", label: "Retention" },
    ],
    color: "from-fuchsia-500 to-purple-600",
    tags: ["Packaging", "Positionnement", "Luxe"],
  },
  {
    id: 7,
    title: "Campagne Google Ads",
    client: "FormaPro Academy",
    category: "Publicite",
    description: "Strategie publicitaire multi-canal avec Google Ads, Facebook Ads et retargeting pour une academie de formation en ligne.",
    challenge: "Reduire le cout d'acquisition client dans un marche concurrentiel",
    results: [
      { metric: "-60%", label: "CPA" },
      { metric: "+400%", label: "ROAS" },
      { metric: "12K", label: "Inscriptions" },
    ],
    color: "from-red-500 to-rose-600",
    tags: ["Google Ads", "Facebook Ads", "Retargeting"],
  },
  {
    id: 8,
    title: "SEO E-commerce Sport",
    client: "SportZone Pro",
    category: "SEO",
    description: "Strategie SEO complete pour un e-commerce d'equipements sportifs avec optimisation technique et content marketing.",
    challenge: "Concurrencer les geants du secteur sur les mots-cles strategiques",
    results: [
      { metric: "Top 3", label: "100+ mots-cles" },
      { metric: "+280%", label: "Trafic SEO" },
      { metric: "+190%", label: "CA organique" },
    ],
    color: "from-lime-500 to-green-600",
    tags: ["SEO Technique", "Content", "E-commerce"],
  },
  {
    id: 9,
    title: "Lancement Produit Tech",
    client: "SmartHome Connect",
    category: "Social Media",
    description: "Campagne de lancement produit sur les reseaux sociaux avec teasing, live events et UGC pour des objets connectes.",
    challenge: "Creer le buzz autour d'un nouveau produit innovant",
    results: [
      { metric: "5M", label: "Reach total" },
      { metric: "50K", label: "Pre-commandes" },
      { metric: "#1", label: "Trending" },
    ],
    color: "from-cyan-500 to-blue-600",
    tags: ["Lancement", "Buzz", "UGC"],
  },
]

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("Tous")
  const [visibleCount, setVisibleCount] = useState(6)

  const filteredProjects = activeCategory === "Tous"
    ? projects
    : projects.filter(project => project.category === activeCategory)

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProjects.length

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setVisibleCount(6)
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Nos Realisations
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Des projets qui <span className="text-primary">transforment</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Chaque projet est une opportunite de creer quelque chose d&apos;exceptionnel. 
            Decouvrez comment nous avons aide nos clients a atteindre leurs objectifs.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Project Header */}
              <div className={`aspect-[16/10] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full blur-3xl" />
                  <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-white rounded-full blur-3xl" />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-secondary">
                  {project.category}
                </div>

                {/* Client name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white/80 text-sm mb-1">Client</p>
                  <p className="text-white font-semibold text-lg">{project.client}</p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-secondary/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary-hover text-white rounded-full"
                  >
                    <Link href={`/portfolio/${project.id}`}>
                      Voir le cas client
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Results */}
                <div className="border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wider">Resultats cles</p>
                  <div className="grid grid-cols-3 gap-2">
                    {project.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <p className="text-lg font-bold text-primary">{result.metric}</p>
                        <p className="text-xs text-muted-foreground">{result.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setVisibleCount(prev => prev + 3)}
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white px-8 rounded-full font-semibold group"
            >
              Charger plus de projets
              <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

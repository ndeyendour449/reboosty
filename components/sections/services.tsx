"use client"

import Link from "next/link"
import { 
  Search, 
  Megaphone, 
  Palette, 
  LineChart, 
  Globe, 
  Users,
  ArrowRight
} from "lucide-react"

const services = [
  {
    icon: Search,
    title: "SEO & Référencement",
    description: "Optimisez votre visibilité sur les moteurs de recherche et attirez un trafic qualifié vers votre site.",
    features: ["Audit SEO complet", "Optimisation on-page", "Stratégie de backlinks"],
  },
  {
    icon: Megaphone,
    title: "Publicité en ligne",
    description: "Campagnes publicitaires ciblées sur Google Ads, Facebook, Instagram et LinkedIn pour maximiser votre ROI.",
    features: ["Google Ads", "Social Media Ads", "Remarketing"],
  },
  {
    icon: Palette,
    title: "Branding & Design",
    description: "Créez une identité visuelle forte et mémorable qui reflète les valeurs de votre entreprise.",
    features: ["Logo & identité", "Charte graphique", "Design web"],
  },
  {
    icon: LineChart,
    title: "Stratégie Digitale",
    description: "Développez une stratégie digitale sur mesure pour atteindre vos objectifs commerciaux.",
    features: ["Analyse de marché", "Plan d'action", "KPIs & reporting"],
  },
  {
    icon: Globe,
    title: "Création de Sites Web",
    description: "Sites web modernes, responsives et optimisés pour convertir vos visiteurs en clients.",
    features: ["Sites vitrines", "E-commerce", "Applications web"],
  },
  {
    icon: Users,
    title: "Community Management",
    description: "Gérez et animez vos communautés sur les réseaux sociaux pour engager votre audience.",
    features: ["Création de contenu", "Modération", "Analyse d'engagement"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Nos Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Des solutions digitales <span className="text-primary">complètes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez notre gamme complète de services pour propulser votre entreprise 
            vers le succès digital.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all"
              >
                En savoir plus
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

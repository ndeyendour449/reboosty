"use client"

import { 
  Search, 
  Megaphone, 
  Palette, 
  LineChart, 
  Globe, 
  Users,
  Check,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "seo",
    icon: Search,
    title: "SEO & Referencement",
    subtitle: "Dominez les resultats de recherche",
    description: "Notre expertise en SEO vous permet d&apos;ameliorer votre visibilite sur Google et d&apos;attirer un trafic qualifie. Nous utilisons des techniques white-hat eprouvees pour des resultats durables.",
    features: [
      "Audit SEO technique complet",
      "Recherche et analyse de mots-cles",
      "Optimisation on-page et technique",
      "Strategie de netlinking ethique",
      "SEO local pour les entreprises locales",
      "Reporting mensuel detaille",
    ],
    stats: { value: "+180%", label: "de trafic organique en moyenne" },
  },
  {
    id: "ads",
    icon: Megaphone,
    title: "Publicite en ligne",
    subtitle: "Maximisez votre retour sur investissement",
    description: "Campagnes publicitaires ultra-ciblees sur Google Ads, Meta (Facebook/Instagram), LinkedIn et TikTok. Nous optimisons chaque euro investi pour maximiser vos conversions.",
    features: [
      "Campagnes Google Ads (Search, Display, Shopping)",
      "Publicites Facebook & Instagram",
      "LinkedIn Ads B2B",
      "TikTok Ads pour toucher la Gen Z",
      "Remarketing & retargeting avance",
      "A/B testing et optimisation continue",
    ],
    stats: { value: "350%", label: "de ROI moyen sur nos campagnes" },
  },
  {
    id: "branding",
    icon: Palette,
    title: "Branding & Design",
    subtitle: "Creez une identite memorable",
    description: "Nous creons des identites visuelles uniques qui captivent votre audience et renforcent la confiance envers votre marque. Du logo a la charte graphique complete.",
    features: [
      "Creation de logo professionnel",
      "Charte graphique complete",
      "Design de supports marketing",
      "Packaging et design produit",
      "Guidelines de marque",
      "Refonte d&apos;identite visuelle",
    ],
    stats: { value: "100+", label: "marques creees ou renovees" },
  },
  {
    id: "strategy",
    icon: LineChart,
    title: "Strategie Digitale",
    subtitle: "Planifiez votre succes",
    description: "Developpez une vision claire de votre presence digitale avec une strategie sur mesure. Nous analysons votre marche, vos concurrents et definissons les actions prioritaires.",
    features: [
      "Analyse de marche et concurrence",
      "Definition des personas clients",
      "Plan d&apos;action marketing detaille",
      "Choix des canaux prioritaires",
      "Definition des KPIs et objectifs",
      "Accompagnement strategique continu",
    ],
    stats: { value: "95%", label: "d&apos;objectifs atteints" },
  },
  {
    id: "web",
    icon: Globe,
    title: "Creation de Sites Web",
    subtitle: "Des sites qui convertissent",
    description: "Sites web modernes, rapides et optimises pour la conversion. Du site vitrine a la boutique e-commerce, nous creons des experiences digitales qui marquent.",
    features: [
      "Sites vitrines professionnels",
      "Boutiques e-commerce Shopify/WooCommerce",
      "Applications web sur mesure",
      "Design UX/UI centre utilisateur",
      "Optimisation des performances",
      "Maintenance et support continu",
    ],
    stats: { value: "200+", label: "sites web lances" },
  },
  {
    id: "social",
    icon: Users,
    title: "Community Management",
    subtitle: "Engagez votre communaute",
    description: "Animez vos reseaux sociaux avec du contenu engageant et construisez une communaute fidele autour de votre marque. Nous gerons votre presence sur tous les reseaux.",
    features: [
      "Strategie de contenu social media",
      "Creation de visuels et videos",
      "Animation et moderation",
      "Gestion de crise",
      "Partenariats influenceurs",
      "Reporting et analytics",
    ],
    stats: { value: "+250%", label: "d&apos;engagement en moyenne" },
  },
]

export function ServicesDetailed() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 lg:gap-16 items-center`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-primary font-semibold">{service.subtitle}</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-secondary">
                  {service.title}
                </h2>

                <p className="text-lg text-muted-foreground">
                  {service.description}
                </p>

                <ul className="grid sm:grid-cols-2 gap-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary-hover text-white rounded-full px-8 group"
                  >
                    <Link href="/contact">
                      Demander un devis
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Visual Card */}
              <div className="flex-1 w-full">
                <div className="relative bg-gradient-to-br from-secondary to-secondary/80 rounded-3xl p-8 md:p-12 text-white overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
                  </div>

                  <div className="relative z-10">
                    <service.icon className="w-16 h-16 text-primary mb-6" />
                    
                    <div className="mb-4">
                      <span className="text-5xl md:text-6xl font-bold text-primary">
                        {service.stats.value}
                      </span>
                    </div>
                    
                    <p className="text-lg text-gray-300">
                      {service.stats.label}
                    </p>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute bottom-4 right-4 w-24 h-24 border-2 border-primary/20 rounded-full" />
                  <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-primary/30 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

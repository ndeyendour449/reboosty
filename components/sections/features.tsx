"use client"

import { 
  Zap, 
  Target, 
  Shield, 
  Clock,
  TrendingUp,
  HeartHandshake
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Résultats Rapides",
    description: "Stratégies optimisées pour des résultats visibles dès les premières semaines de collaboration.",
  },
  {
    icon: Target,
    title: "Approche Ciblée",
    description: "Nous identifions et ciblons précisément votre audience idéale pour maximiser l'impact.",
  },
  {
    icon: Shield,
    title: "Transparence Totale",
    description: "Accès à des rapports détaillés et une communication claire sur toutes nos actions.",
  },
  {
    icon: Clock,
    title: "Support 24/7",
    description: "Une équipe dédiée disponible pour répondre à vos questions à tout moment.",
  },
  {
    icon: TrendingUp,
    title: "ROI Optimisé",
    description: "Chaque euro investi est optimisé pour générer le meilleur retour sur investissement.",
  },
  {
    icon: HeartHandshake,
    title: "Partenariat Durable",
    description: "Nous construisons des relations long terme basées sur la confiance et les résultats.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            Pourquoi nous choisir
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Les avantages de travailler avec{" "}
            <span className="text-primary">ReBoosty</span>
          </h2>
          <p className="text-lg text-gray-400">
            Découvrez ce qui fait de nous le partenaire idéal pour votre 
            transformation digitale.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

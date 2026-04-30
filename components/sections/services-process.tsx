"use client"

import { 
  MessageSquare, 
  Search, 
  Lightbulb, 
  Rocket,
  BarChart,
  ArrowRight
} from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Decouverte",
    description: "Nous echangeons sur vos objectifs, votre marche et vos defis. Cette etape nous permet de comprendre parfaitement vos besoins.",
    duration: "1-2 jours",
  },
  {
    number: "02",
    icon: Search,
    title: "Analyse",
    description: "Audit complet de votre presence digitale actuelle, analyse de la concurrence et identification des opportunites de croissance.",
    duration: "3-5 jours",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Strategie",
    description: "Elaboration d&apos;une strategie sur mesure avec des objectifs clairs, des KPIs definis et un plan d&apos;action detaille.",
    duration: "5-7 jours",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Execution",
    description: "Mise en oeuvre de la strategie avec une equipe dediee. Communication reguliere et ajustements en temps reel.",
    duration: "En continu",
  },
  {
    number: "05",
    icon: BarChart,
    title: "Optimisation",
    description: "Suivi des performances, reporting detaille et optimisation continue pour maximiser vos resultats.",
    duration: "Mensuel",
  },
]

export function ServicesProcess() {
  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Notre Methode
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Un processus <span className="text-primary">eprouve</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Notre methodologie structuree garantit des resultats mesurables et une collaboration efficace a chaque etape de votre projet.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Card */}
                <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-lg transition-all h-full">
                  {/* Number Badge */}
                  <div className="relative z-10 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-secondary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {step.description}
                  </p>

                  {/* Duration Badge */}
                  <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
                    {step.duration}
                  </span>
                </div>

                {/* Arrow - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

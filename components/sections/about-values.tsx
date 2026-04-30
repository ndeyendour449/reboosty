"use client"

import { Heart, Zap, Shield, Users, Sparkles, Target } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "Nous aimons ce que nous faisons et cela se reflate dans chaque projet que nous realisons.",
    color: "bg-red-500",
  },
  {
    icon: Shield,
    title: "Transparence",
    description: "Communication claire, rapports detailles et honnataÌte dans toutes nos interactions.",
    color: "bg-emerald-500",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Nous restons a la pointe des tendances pour offrir des solutions modernes et efficaces.",
    color: "bg-amber-500",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Nous travaillons main dans la main avec nos clients comme de vrais partenaires.",
    color: "bg-blue-500",
  },
  {
    icon: Target,
    title: "Resultats",
    description: "Chaque action est guidee par l'objectif de generer des resultats concrets et mesurables.",
    color: "bg-primary",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    description: "Nous visons l'excellence dans chaque detail, du design a la performance technique.",
    color: "bg-indigo-500",
  },
]

export function AboutValues() {
  return (
    <section className="py-20 md:py-32 bg-background-alt">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Nos Valeurs
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Les valeurs qui nous <span className="text-primary">definissent</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ces principes fondamentaux guident chacune de nos actions et decisions, 
            assurant une collaboration fructueuse avec nos clients.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-8 hover:shadow-xl transition-shadow group"
            >
              <div className={`w-14 h-14 ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { Users, Award, TrendingUp, Clock } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "200+",
    label: "Clients satisfaits",
    description: "Entreprises accompagnees",
  },
  {
    icon: Award,
    value: "98%",
    label: "Taux de satisfaction",
    description: "Clients recommandent nos services",
  },
  {
    icon: TrendingUp,
    value: "350%",
    label: "ROI moyen",
    description: "Retour sur investissement",
  },
  {
    icon: Clock,
    value: "10+",
    label: "Annees d'experience",
    description: "En marketing digital",
  },
]

export function AboutStats() {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-white mb-1">
                {stat.label}
              </div>
              <div className="text-gray-400 text-sm">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

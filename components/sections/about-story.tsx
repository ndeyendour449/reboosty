"use client"

import { Target, Lightbulb, Users, TrendingUp } from "lucide-react"

const milestones = [
  {
    year: "2014",
    title: "Creation de ReBoosty",
    description: "Alexandre Dupont fonde ReBoosty avec la vision de democratiser le marketing digital pour les PME.",
  },
  {
    year: "2016",
    title: "Premiere expansion",
    description: "Ouverture de notre premier bureau a Paris et recrutement de nos premiers experts SEO et design.",
  },
  {
    year: "2019",
    title: "100 clients actifs",
    description: "Cap symbolique des 100 clients accompagnes avec un taux de satisfaction de 97%.",
  },
  {
    year: "2022",
    title: "Expansion internationale",
    description: "Lancement de nos services en Belgique et en Suisse, avec une equipe de 25 experts.",
  },
  {
    year: "2024",
    title: "Leader reconnu",
    description: "ReBoosty devient une reference en marketing digital avec plus de 200 projets reussis.",
  },
]

export function AboutStory() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Story Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Notre Histoire
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
              Une aventure nee de la <span className="text-primary">passion</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              ReBoosty est nee d&apos;un constat simple : trop d&apos;entreprises peinent a 
              exploiter le plein potentiel du digital. Notre fondateur, Alexandre Dupont, 
              apres 5 ans dans de grandes agences, a decide de creer une structure 
              differente, plus humaine et plus proche de ses clients.
            </p>
            
            <p className="text-muted-foreground mb-8">
              Aujourd&apos;hui, ReBoosty c&apos;est une equipe de 25 experts passionnes qui 
              partagent la meme ambition : transformer chaque projet en succes mesurable. 
              Notre approche combine expertise technique, creativite et une ecoute 
              attentive des besoins de nos clients.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-secondary rounded-xl p-6 text-white">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">Notre Mission</h3>
                <p className="text-gray-400 text-sm">
                  Accompagner les entreprises vers une croissance digitale durable et mesurable.
                </p>
              </div>
              
              <div className="bg-background-alt rounded-xl p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">Notre Vision</h3>
                <p className="text-muted-foreground text-sm">
                  Devenir le partenaire digital de reference pour les entreprises ambitieuses.
                </p>
              </div>
            </div>
          </div>

          {/* Right - Timeline */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative pl-12">
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  
                  {/* Content */}
                  <div className="bg-background-alt rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <span className="text-primary font-bold text-lg">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-secondary mt-1 mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { Linkedin, Twitter } from "lucide-react"

const team = [
  {
    name: "Alexandre Dupont",
    role: "CEO & Fondateur",
    bio: "15 ans d'expérience en marketing digital",
    avatar: "AD",
    color: "bg-blue-500",
  },
  {
    name: "Julie Moreau",
    role: "Directrice Créative",
    bio: "Experte en branding et design UX/UI",
    avatar: "JM",
    color: "bg-pink-500",
  },
  {
    name: "Lucas Martin",
    role: "Head of SEO",
    bio: "Spécialiste SEO certifié Google",
    avatar: "LM",
    color: "bg-emerald-500",
  },
  {
    name: "Emma Richard",
    role: "Social Media Manager",
    bio: "Stratège en contenu et community management",
    avatar: "ER",
    color: "bg-violet-500",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Notre Équipe
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Les <span className="text-primary">experts</span> derrière votre succès
          </h2>
          <p className="text-lg text-muted-foreground">
            Une équipe passionnée et expérimentée dédiée à la réussite de vos 
            projets digitaux.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group text-center"
            >
              {/* Avatar */}
              <div className="relative mb-6 mx-auto w-48 h-48">
                <div className={`w-full h-full ${member.color} rounded-2xl flex items-center justify-center text-white text-4xl font-bold group-hover:scale-105 transition-transform`}>
                  {member.avatar}
                </div>
                
                {/* Social Links Overlay */}
                <div className="absolute inset-0 bg-secondary/80 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                    aria-label={`LinkedIn de ${member.name}`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                    aria-label={`Twitter de ${member.name}`}
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-xl font-bold text-secondary mb-1">{member.name}</h3>
              <div className="text-primary font-medium mb-2">{member.role}</div>
              <p className="text-muted-foreground text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

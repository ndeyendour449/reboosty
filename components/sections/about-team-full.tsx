"use client"

import { Linkedin, Twitter, Mail } from "lucide-react"

const leadership = [
  {
    name: "Alexandre Dupont",
    role: "CEO & Fondateur",
    bio: "Entrepreneur passionne avec plus de 15 ans d'experience en marketing digital. Ancien directeur marketing chez une agence internationale, Alexandre a fonde ReBoosty pour offrir une approche plus humaine du marketing digital.",
    avatar: "AD",
    color: "bg-blue-600",
    linkedin: "#",
    twitter: "#",
    email: "alexandre@reboosty.com",
  },
  {
    name: "Julie Moreau",
    role: "Directrice Creative",
    bio: "Designer UX/UI primee avec un oeil unique pour le detail. Julie dirige notre equipe creative et s'assure que chaque projet reflete l'identite unique de nos clients tout en maximisant l'engagement utilisateur.",
    avatar: "JM",
    color: "bg-pink-500",
    linkedin: "#",
    twitter: "#",
    email: "julie@reboosty.com",
  },
]

const team = [
  {
    name: "Lucas Martin",
    role: "Head of SEO",
    bio: "Expert SEO certifie Google avec 8 ans d'experience",
    avatar: "LM",
    color: "bg-emerald-500",
  },
  {
    name: "Emma Richard",
    role: "Social Media Manager",
    bio: "Specialiste en strategie de contenu et engagement",
    avatar: "ER",
    color: "bg-violet-500",
  },
  {
    name: "Thomas Bernard",
    role: "Developpeur Senior",
    bio: "Expert en developpement web et performance",
    avatar: "TB",
    color: "bg-cyan-500",
  },
  {
    name: "Sophie Petit",
    role: "PPC Specialist",
    bio: "Experte en campagnes publicitaires Google & Meta",
    avatar: "SP",
    color: "bg-amber-500",
  },
  {
    name: "Nicolas Durand",
    role: "Data Analyst",
    bio: "Specialiste en analytics et reporting",
    avatar: "ND",
    color: "bg-indigo-500",
  },
  {
    name: "Camille Leroy",
    role: "Content Manager",
    bio: "Redactrice et strategiste de contenu",
    avatar: "CL",
    color: "bg-rose-500",
  },
]

export function AboutTeamFull() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Notre Equipe
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Rencontrez les <span className="text-primary">experts</span> derriere ReBoosty
          </h2>
          <p className="text-lg text-muted-foreground">
            Une equipe de passionnes devoues a la reussite de vos projets digitaux.
          </p>
        </div>

        {/* Leadership */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {leadership.map((member, index) => (
            <div
              key={index}
              className="bg-background-alt rounded-2xl p-8 flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Avatar */}
              <div className={`w-24 h-24 ${member.color} rounded-2xl flex items-center justify-center text-white text-3xl font-bold flex-shrink-0`}>
                {member.avatar}
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-secondary mb-1">{member.name}</h3>
                <div className="text-primary font-semibold mb-3">{member.role}</div>
                <p className="text-muted-foreground mb-4">{member.bio}</p>
                
                {/* Social Links */}
                <div className="flex gap-3">
                  <a
                    href={member.linkedin}
                    className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                    aria-label={`LinkedIn de ${member.name}`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={member.twitter}
                    className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                    aria-label={`Twitter de ${member.name}`}
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors"
                    aria-label={`Email de ${member.name}`}
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className={`w-20 h-20 ${member.color} rounded-xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                {member.avatar}
              </div>
              <h3 className="font-bold text-secondary mb-1">{member.name}</h3>
              <div className="text-primary text-sm font-medium mb-1">{member.role}</div>
              <p className="text-muted-foreground text-xs">{member.bio}</p>
            </div>
          ))}
        </div>

        {/* Join Team CTA */}
        <div className="mt-16 text-center bg-secondary rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Rejoignez notre equipe !
          </h3>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Nous sommes toujours a la recherche de talents passionnes par le marketing digital. 
            Decouvrez nos opportunites de carriere.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Voir les offres
          </a>
        </div>
      </div>
    </section>
  )
}

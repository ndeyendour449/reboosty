"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "Combien coute une prestation de marketing digital ?",
    answer: "Nos tarifs varient selon la complexite et l&apos;envergure de votre projet. Nous proposons des forfaits a partir de 1 500€/mois pour les TPE/PME et des solutions sur mesure pour les grandes entreprises. Contactez-nous pour un devis personnalise gratuit.",
  },
  {
    question: "Quels resultats puis-je attendre et en combien de temps ?",
    answer: "Les premiers resultats sont generalement visibles des le premier mois pour les campagnes publicitaires. Pour le SEO, comptez 3 a 6 mois pour des resultats significatifs. Nous definissons des KPIs clairs des le debut et vous fournissons des rapports mensuels detailles.",
  },
  {
    question: "Travaillez-vous avec des entreprises de toutes tailles ?",
    answer: "Oui ! Nous accompagnons des startups, des TPE/PME et des grandes entreprises. Nos solutions s&apos;adaptent a votre budget et a vos objectifs. Chaque client beneficie d&apos;un accompagnement personnalise.",
  },
  {
    question: "Comment se deroule la collaboration au quotidien ?",
    answer: "Vous aurez un chef de projet dedie comme point de contact principal. Nous utilisons des outils collaboratifs (Slack, Notion) pour une communication fluide. Des points hebdomadaires ou bi-mensuels sont organises selon vos preferences.",
  },
  {
    question: "Proposez-vous des formations pour nos equipes internes ?",
    answer: "Absolument ! Nous proposons des formations sur mesure en marketing digital, SEO, publicite en ligne et community management. Ces formations peuvent etre dispensees en presentiel ou en visioconference.",
  },
  {
    question: "Quelle est la duree minimale d&apos;engagement ?",
    answer: "Pour les prestations recurrentes (SEO, community management), nous recommandons un engagement minimum de 6 mois pour des resultats optimaux. Pour les projets ponctuels (creation de site, branding), la duree depend du projet.",
  },
  {
    question: "Comment mesurez-vous le succes de vos actions ?",
    answer: "Nous definissons ensemble des KPIs precis (trafic, conversions, ROI, engagement...) et utilisons des outils analytiques avances. Vous recevez des rapports mensuels detailles avec des recommandations d&apos;optimisation.",
  },
  {
    question: "Travaillez-vous avec des clients internationaux ?",
    answer: "Oui, nous accompagnons des clients en France et a l&apos;international. Nos equipes sont bilingues francais/anglais et peuvent gerer des campagnes multilingues et multi-pays.",
  },
]

export function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Questions <span className="text-primary">frequentes</span>
            </h2>
            <p className="text-muted-foreground">
              Retrouvez les reponses aux questions les plus courantes sur nos services.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left bg-card hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold text-secondary pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-primary flex-shrink-0 transition-transform duration-200",
                      openIndex === index && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-200",
                    openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="p-5 pt-0 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

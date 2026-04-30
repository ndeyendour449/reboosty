"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  CheckCircle,
  Loader2,
  Clock,
  MessageSquare,
  Headphones,
  FileText
} from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@reboosty.com",
    href: "mailto:contact@reboosty.com",
    description: "Réponse sous 24h",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+33 1 23 45 67 89",
    href: "tel:+33123456789",
    description: "Lun-Ven 9h-18h",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "123 Avenue des Champs-Élysées",
    href: "https://maps.google.com",
    description: "75008 Paris, France",
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Lundi - Vendredi",
    href: "#",
    description: "9h00 - 18h00",
  },
]

const contactReasons = [
  {
    icon: MessageSquare,
    title: "Demande de devis",
    description: "Recevez une estimation personnalisée pour votre projet",
  },
  {
    icon: Headphones,
    title: "Support client",
    description: "Assistance pour les clients existants",
  },
  {
    icon: FileText,
    title: "Partenariat",
    description: "Explorons des opportunités de collaboration",
  },
]

const services = [
  "SEO & Référencement",
  "Publicité en ligne",
  "Branding & Identité",
  "Stratégie digitale",
  "Création de site web",
  "Community Management",
  "Autre",
]

const budgetRanges = [
  "Moins de 5 000€",
  "5 000€ - 10 000€",
  "10 000€ - 25 000€",
  "25 000€ - 50 000€",
  "Plus de 50 000€",
]

export function ContactFullSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = "Le nom est requis"
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email invalide"
    }

    if (!formData.service) {
      newErrors.service = "Veuillez sélectionner un service"
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis"
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Le message doit contenir au moins 20 caractères"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", company: "", email: "", phone: "", service: "", budget: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Contact Reasons */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactReasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-muted rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary mb-1">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-secondary mb-6">
              Nos coordonnées
            </h2>
            <p className="text-muted-foreground mb-8">
              N&apos;hésitez pas à nous contacter par le moyen qui vous convient le mieux. 
              Notre équipe est disponible pour répondre à toutes vos questions.
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-start gap-4 p-4 bg-muted rounded-xl hover:bg-primary/5 transition-colors group"
                >
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <info.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{info.label}</div>
                    <div className="font-semibold text-secondary">{info.value}</div>
                    <div className="text-sm text-muted-foreground">{info.description}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8 p-6 bg-secondary rounded-xl">
              <h4 className="text-white font-semibold mb-4">Suivez-nous</h4>
              <p className="text-gray-400 text-sm mb-4">
                Restez informé de nos actualités et conseils en marketing digital.
              </p>
              <div className="flex gap-3">
                {[
                  { name: "Facebook", letter: "F" },
                  { name: "Twitter", letter: "X" },
                  { name: "Instagram", letter: "I" },
                  { name: "LinkedIn", letter: "L" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
                    aria-label={`Suivez-nous sur ${social.name}`}
                  >
                    <span className="text-sm font-medium">{social.letter}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-border rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-secondary mb-2">
                Parlez-nous de votre projet
              </h2>
              <p className="text-muted-foreground mb-8">
                Remplissez le formulaire ci-dessous et nous vous recontacterons rapidement.
              </p>

              {isSubmitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">Message envoyé avec succès !</h3>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Merci de nous avoir contacté. Notre équipe analysera votre demande et vous 
                    répondra dans les 24 heures ouvrées.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-primary hover:bg-primary-hover text-white"
                    >
                      Envoyer un autre message
                    </Button>
                    <Button
                      variant="outline"
                      className="border-secondary text-secondary hover:bg-secondary hover:text-white"
                      asChild
                    >
                      <a href="/">Retour à l&apos;accueil</a>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Company */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-secondary mb-2">
                        Nom complet <span className="text-primary">*</span>
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jean Dupont"
                        className={`h-12 ${errors.name ? "border-red-500 focus:ring-red-500" : ""}`}
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-secondary mb-2">
                        Entreprise
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Votre entreprise"
                        className="h-12"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-secondary mb-2">
                        Email <span className="text-primary">*</span>
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jean@exemple.com"
                        className={`h-12 ${errors.email ? "border-red-500 focus:ring-red-500" : ""}`}
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-2">
                        Téléphone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+33 6 12 34 56 78"
                        className="h-12"
                      />
                    </div>
                  </div>

                  {/* Service & Budget */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-secondary mb-2">
                        Service souhaité <span className="text-primary">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`w-full h-12 px-4 rounded-md border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.service ? "border-red-500" : "border-input"
                        }`}
                      >
                        <option value="">Sélectionnez un service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-secondary mb-2">
                        Budget estimé
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full h-12 px-4 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Sélectionnez une fourchette</option>
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-secondary mb-2">
                      Votre message <span className="text-primary">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre projet, vos objectifs et vos attentes..."
                      rows={6}
                      className={errors.message ? "border-red-500 focus:ring-red-500" : ""}
                    />
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                    <p className="text-sm text-muted-foreground mt-2">
                      Minimum 20 caractères. Plus vous êtes précis, mieux nous pourrons vous aider.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-primary hover:bg-primary-hover text-white h-14 rounded-xl font-semibold text-lg"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 w-5 h-5" />
                          Envoyer ma demande
                        </>
                      )}
                    </Button>
                  </div>

                  <p className="text-sm text-muted-foreground text-center">
                    En soumettant ce formulaire, vous acceptez notre{" "}
                    <a href="#" className="text-primary hover:underline">politique de confidentialité</a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const offices = [
  {
    city: "Paris",
    address: "123 Avenue des Champs-Élysées",
    postalCode: "75008 Paris",
    phone: "+33 1 23 45 67 89",
    email: "paris@reboosty.com",
    isHeadquarters: true,
  },
  {
    city: "Lyon",
    address: "45 Rue de la République",
    postalCode: "69002 Lyon",
    phone: "+33 4 56 78 90 12",
    email: "lyon@reboosty.com",
    isHeadquarters: false,
  },
  {
    city: "Marseille",
    address: "78 Rue Paradis",
    postalCode: "13006 Marseille",
    phone: "+33 4 91 23 45 67",
    email: "marseille@reboosty.com",
    isHeadquarters: false,
  },
]

export function ContactMap() {
  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Nos bureaux
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            Venez nous <span className="text-primary">rencontrer</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Présents dans les principales villes de France, nous sommes toujours 
            proches de vous pour discuter de vos projets.
          </p>
        </div>

        {/* Offices Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {offices.map((office, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow ${
                office.isHeadquarters ? "ring-2 ring-primary" : ""
              }`}
            >
              {office.isHeadquarters && (
                <div className="absolute -top-3 left-6 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                  Siège social
                </div>
              )}
              
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-secondary">{office.city}</h3>
                  <p className="text-muted-foreground">{office.address}</p>
                  <p className="text-muted-foreground">{office.postalCode}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${office.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="font-medium">Tél:</span> {office.phone}
                </a>
                <a
                  href={`mailto:${office.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="font-medium">Email:</span> {office.email}
                </a>
              </div>

              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                asChild
              >
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    `${office.address}, ${office.postalCode}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Voir sur Google Maps
                </a>
              </Button>
            </div>
          ))}
        </div>

        {/* Map Embed */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg h-[400px] md:h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2158670424344!2d2.2977614!3d48.8708394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fec746f3685%3A0x7c85c81c55d8d7f4!2sAv.%20des%20Champs-%C3%89lys%C3%A9es%2C%20Paris%2C%20France!5e0!3m2!1sfr!2sfr!4v1650000000000!5m2!1sfr!2sfr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localisation ReBoosty"
          />
          
          {/* Map Overlay Card */}
          <div className="absolute bottom-6 left-6 bg-white rounded-xl p-6 shadow-lg max-w-sm hidden md:block">
            <h4 className="font-bold text-secondary mb-2">ReBoosty - Siège Social</h4>
            <p className="text-sm text-muted-foreground mb-4">
              123 Avenue des Champs-Élysées<br />
              75008 Paris, France
            </p>
            <div className="flex gap-3">
              <Button size="sm" className="bg-primary hover:bg-primary-hover text-white" asChild>
                <a href="tel:+33123456789">Appeler</a>
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white"
                asChild
              >
                <a
                  href="https://maps.google.com/?q=123+Avenue+des+Champs-Élysées,+75008+Paris"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Itinéraire
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

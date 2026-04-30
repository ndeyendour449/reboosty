import { Header } from "@/components/header"
import { HeroSection } from "@/components/sections/hero"
import { ServicesSection } from "@/components/sections/services"
import { AboutSection } from "@/components/sections/about"
import { FeaturesSection } from "@/components/sections/features"
import { PortfolioSection } from "@/components/sections/portfolio"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { TeamSection } from "@/components/sections/team"
import { BlogPreviewSection } from "@/components/sections/blog-preview"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Header />
      
      {/* Hero Section - Main banner with CTA and stats */}
      <HeroSection />
      
      {/* Services Section - 6 service cards */}
      <ServicesSection />
      
      {/* About Section - Company presentation */}
      <AboutSection />
      
      {/* Features Section - Why choose us */}
      <FeaturesSection />
      
      {/* Portfolio Section - Recent projects with filter */}
      <PortfolioSection />
      
      {/* Testimonials Section - Client reviews slider */}
      <TestimonialsSection />
      
      {/* Team Section - Team members */}
      <TeamSection />
      
      {/* Blog Preview Section - Latest articles */}
      <BlogPreviewSection />
      
      {/* Contact Section - Contact form and info */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}

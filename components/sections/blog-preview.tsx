"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "10 tendances SEO à suivre en 2024",
    excerpt: "Découvrez les dernières tendances en référencement naturel pour garder une longueur d'avance sur la concurrence.",
    category: "SEO",
    author: "Lucas Martin",
    date: "15 Mars 2024",
    readTime: "5 min",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Comment créer une stratégie social media efficace",
    excerpt: "Les étapes clés pour développer une présence impactante sur les réseaux sociaux et engager votre audience.",
    category: "Social Media",
    author: "Emma Richard",
    date: "12 Mars 2024",
    readTime: "7 min",
    color: "bg-pink-500",
  },
  {
    id: 3,
    title: "L'importance du branding pour les startups",
    excerpt: "Pourquoi investir dans votre identité de marque est crucial pour le succès de votre startup.",
    category: "Branding",
    author: "Julie Moreau",
    date: "8 Mars 2024",
    readTime: "4 min",
    color: "bg-emerald-500",
  },
]

export function BlogPreviewSection() {
  return (
    <section id="blog" className="py-20 md:py-32 bg-background-alt">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Notre Blog
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Derniers <span className="text-primary">articles</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Restez informé des dernières tendances et conseils en marketing 
            digital avec nos articles d&apos;experts.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className={`aspect-[16/10] ${post.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                
                {/* Category Badge */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-secondary">
                  {post.category}
                </span>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  <Link href="/blog">{post.title}</Link>
                </h3>

                {/* Excerpt */}
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Author & Link */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all"
                  >
                    Lire plus
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white px-8 rounded-full font-semibold group"
          >
            <Link href="/blog">
              Voir tous les articles
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

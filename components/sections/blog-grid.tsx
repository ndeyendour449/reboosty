"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  User, 
  Search,
  Tag
} from "lucide-react"

const categories = [
  { id: "all", label: "Tous", count: 12 },
  { id: "seo", label: "SEO", count: 4 },
  { id: "social-media", label: "Social Media", count: 3 },
  { id: "branding", label: "Branding", count: 2 },
  { id: "publicite", label: "Publicite", count: 2 },
  { id: "strategie", label: "Strategie", count: 1 },
]

const allPosts = [
  {
    id: 1,
    slug: "tendances-seo-2024",
    title: "10 tendances SEO a suivre en 2024",
    excerpt: "Decouvrez les dernieres tendances en referencement naturel pour garder une longueur d'avance sur la concurrence et optimiser votre visibilite.",
    category: "SEO",
    categoryId: "seo",
    author: "Lucas Martin",
    authorRole: "Expert SEO",
    date: "15 Mars 2024",
    readTime: "5 min",
    color: "bg-blue-500",
    featured: true,
    tags: ["SEO", "Google", "Algorithme"],
  },
  {
    id: 2,
    slug: "strategie-social-media-efficace",
    title: "Comment creer une strategie social media efficace",
    excerpt: "Les etapes cles pour developper une presence impactante sur les reseaux sociaux et engager votre audience de maniere authentique.",
    category: "Social Media",
    categoryId: "social-media",
    author: "Emma Richard",
    authorRole: "Social Media Manager",
    date: "12 Mars 2024",
    readTime: "7 min",
    color: "bg-pink-500",
    featured: true,
    tags: ["Instagram", "TikTok", "Engagement"],
  },
  {
    id: 3,
    slug: "importance-branding-startups",
    title: "L'importance du branding pour les startups",
    excerpt: "Pourquoi investir dans votre identite de marque est crucial pour le succes de votre startup et comment construire une marque forte.",
    category: "Branding",
    categoryId: "branding",
    author: "Julie Moreau",
    authorRole: "Directrice Artistique",
    date: "8 Mars 2024",
    readTime: "4 min",
    color: "bg-emerald-500",
    featured: false,
    tags: ["Identite", "Logo", "Startup"],
  },
  {
    id: 4,
    slug: "google-ads-roi-maximum",
    title: "Maximiser votre ROI avec Google Ads",
    excerpt: "Techniques avancees pour optimiser vos campagnes publicitaires et obtenir le meilleur retour sur investissement possible.",
    category: "Publicite",
    categoryId: "publicite",
    author: "Thomas Dubois",
    authorRole: "Traffic Manager",
    date: "5 Mars 2024",
    readTime: "8 min",
    color: "bg-amber-500",
    featured: false,
    tags: ["Google Ads", "PPC", "Conversion"],
  },
  {
    id: 5,
    slug: "content-marketing-btob",
    title: "Content Marketing B2B : le guide complet",
    excerpt: "Strategies de contenu pour les entreprises B2B : comment attirer, engager et convertir vos prospects en clients fideles.",
    category: "Strategie",
    categoryId: "strategie",
    author: "Marie Lambert",
    authorRole: "Content Strategist",
    date: "1 Mars 2024",
    readTime: "10 min",
    color: "bg-indigo-500",
    featured: false,
    tags: ["B2B", "Content", "Lead Gen"],
  },
  {
    id: 6,
    slug: "seo-local-commerces",
    title: "SEO Local : boostez votre commerce de proximite",
    excerpt: "Comment optimiser votre presence locale sur Google pour attirer plus de clients dans votre etablissement physique.",
    category: "SEO",
    categoryId: "seo",
    author: "Lucas Martin",
    authorRole: "Expert SEO",
    date: "25 Fevrier 2024",
    readTime: "6 min",
    color: "bg-blue-500",
    featured: false,
    tags: ["SEO Local", "Google Maps", "Commerce"],
  },
  {
    id: 7,
    slug: "reels-instagram-engagement",
    title: "Reels Instagram : multipliez votre engagement",
    excerpt: "Tout ce que vous devez savoir pour creer des Reels viraux et augmenter votre visibilite sur Instagram.",
    category: "Social Media",
    categoryId: "social-media",
    author: "Emma Richard",
    authorRole: "Social Media Manager",
    date: "20 Fevrier 2024",
    readTime: "5 min",
    color: "bg-pink-500",
    featured: false,
    tags: ["Reels", "Instagram", "Video"],
  },
  {
    id: 8,
    slug: "refonte-identite-visuelle",
    title: "Reussir sa refonte d'identite visuelle",
    excerpt: "Les etapes essentielles pour moderniser votre marque sans perdre votre ADN et garder la confiance de vos clients.",
    category: "Branding",
    categoryId: "branding",
    author: "Julie Moreau",
    authorRole: "Directrice Artistique",
    date: "15 Fevrier 2024",
    readTime: "7 min",
    color: "bg-emerald-500",
    featured: false,
    tags: ["Rebranding", "Design", "Identite"],
  },
  {
    id: 9,
    slug: "facebook-ads-ecommerce",
    title: "Facebook Ads pour e-commerce : strategies gagnantes",
    excerpt: "Optimisez vos campagnes Meta Ads pour votre boutique en ligne et augmentez vos ventes de maniere rentable.",
    category: "Publicite",
    categoryId: "publicite",
    author: "Thomas Dubois",
    authorRole: "Traffic Manager",
    date: "10 Fevrier 2024",
    readTime: "9 min",
    color: "bg-amber-500",
    featured: false,
    tags: ["Meta Ads", "E-commerce", "ROAS"],
  },
  {
    id: 10,
    slug: "core-web-vitals-seo",
    title: "Core Web Vitals : l'impact sur votre SEO",
    excerpt: "Comprendre et optimiser les metriques de performance web pour ameliorer votre positionnement Google.",
    category: "SEO",
    categoryId: "seo",
    author: "Lucas Martin",
    authorRole: "Expert SEO",
    date: "5 Fevrier 2024",
    readTime: "8 min",
    color: "bg-blue-500",
    featured: false,
    tags: ["Core Web Vitals", "Performance", "UX"],
  },
  {
    id: 11,
    slug: "linkedin-personal-branding",
    title: "Personal Branding sur LinkedIn",
    excerpt: "Construisez votre marque personnelle sur LinkedIn pour developper votre reseau et attirer des opportunites professionnelles.",
    category: "Social Media",
    categoryId: "social-media",
    author: "Emma Richard",
    authorRole: "Social Media Manager",
    date: "1 Fevrier 2024",
    readTime: "6 min",
    color: "bg-pink-500",
    featured: false,
    tags: ["LinkedIn", "Personal Branding", "B2B"],
  },
  {
    id: 12,
    slug: "seo-technique-checklist",
    title: "Checklist SEO Technique complete 2024",
    excerpt: "Tous les elements techniques a verifier pour un site parfaitement optimise : crawl, indexation, vitesse et structure.",
    category: "SEO",
    categoryId: "seo",
    author: "Lucas Martin",
    authorRole: "Expert SEO",
    date: "28 Janvier 2024",
    readTime: "12 min",
    color: "bg-blue-500",
    featured: false,
    tags: ["SEO Technique", "Audit", "Checklist"],
  },
]

export function BlogGrid() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(6)

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory = activeCategory === "all" || post.categoryId === activeCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const featuredPosts = filteredPosts.filter(post => post.featured).slice(0, 2)
  const regularPosts = filteredPosts.filter(post => !post.featured || featuredPosts.length === 0)
  const visiblePosts = regularPosts.slice(0, visibleCount)
  const hasMore = visibleCount < regularPosts.length

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6)
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Search and Filters */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 rounded-full border-border focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id)
                  setVisibleCount(6)
                }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {category.label}
                <span className="ml-2 opacity-70">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && activeCategory === "all" && !searchQuery && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-secondary mb-8">Articles a la une</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {/* Large Image */}
                  <div className={`aspect-[16/9] ${post.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Featured Badge */}
                    <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      A la une
                    </span>

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm mb-3">
                        {post.category}
                      </span>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="text-white/80 line-clamp-2 mb-4">{post.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-white/70">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* All Posts Grid */}
        <div>
          <h2 className="text-2xl font-bold text-secondary mb-8">
            {activeCategory === "all" && !searchQuery ? "Tous les articles" : `${filteredPosts.length} article${filteredPosts.length > 1 ? "s" : ""} trouve${filteredPosts.length > 1 ? "s" : ""}`}
          </h2>
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-2">Aucun article trouve</h3>
              <p className="text-muted-foreground mb-6">Essayez avec d&apos;autres mots-cles ou categories</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setActiveCategory("all")
                }}
                className="border-primary text-primary hover:bg-primary hover:text-white"
              >
                Reinitialiser les filtres
              </Button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visiblePosts.map((post) => (
                  <article
                    key={post.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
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
                      <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      {/* Excerpt */}
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                          >
                            <Tag className="w-3 h-3" />
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Author & Link */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-semibold">
                            {post.author.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-secondary">{post.author}</p>
                            <p className="text-xs text-muted-foreground">{post.authorRole}</p>
                          </div>
                        </div>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all"
                        >
                          Lire
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div className="text-center mt-12">
                  <Button
                    onClick={handleLoadMore}
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-white px-8 rounded-full font-semibold"
                  >
                    Charger plus d&apos;articles
                    <ArrowRight className="ml-2" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-20 bg-secondary rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Recevez nos meilleurs articles
          </h3>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Inscrivez-vous a notre newsletter et recevez chaque semaine nos conseils 
            et actualites en marketing digital directement dans votre boite mail.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-full px-6"
            />
            <Button
              type="submit"
              className="bg-primary hover:bg-primary-hover text-white rounded-full px-8 font-semibold"
            >
              S&apos;inscrire
            </Button>
          </form>
          <p className="text-white/50 text-sm mt-4">
            Pas de spam, desabonnement en un clic.
          </p>
        </div>
      </div>
    </section>
  )
}

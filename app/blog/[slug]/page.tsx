import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Share2,
  Linkedin,
  Twitter,
  Facebook,
  Tag,
  ArrowRight
} from "lucide-react"

// This would normally come from a CMS or database
const articles: Record<string, {
  title: string
  excerpt: string
  content: string[]
  category: string
  author: string
  authorRole: string
  authorBio: string
  date: string
  readTime: string
  tags: string[]
  color: string
}> = {
  "tendances-seo-2024": {
    title: "10 tendances SEO a suivre en 2024",
    excerpt: "Decouvrez les dernieres tendances en referencement naturel pour garder une longueur d'avance sur la concurrence.",
    content: [
      "Le monde du SEO evolue constamment, et 2024 ne fait pas exception. Les moteurs de recherche, Google en tete, continuent d'affiner leurs algorithmes pour offrir une experience utilisateur toujours plus pertinente. Voici les 10 tendances majeures a surveiller cette annee.",
      
      "## 1. L'Intelligence Artificielle au coeur du SEO\n\nAvec l'integration de l'IA generative dans les resultats de recherche, il devient crucial d'optimiser votre contenu pour ces nouveaux formats. Les featured snippets et les reponses directes prennent de plus en plus de place dans les SERPs.",
      
      "## 2. L'Experience Utilisateur (UX) comme facteur de classement\n\nGoogle continue de mettre l'accent sur les Core Web Vitals. La vitesse de chargement, l'interactivite et la stabilite visuelle de vos pages sont des criteres essentiels pour un bon positionnement.",
      
      "## 3. Le contenu E-E-A-T\n\nL'Experience, l'Expertise, l'Autorite et la Fiabilite (E-E-A-T) sont plus importants que jamais. Google privilegle les contenus rediges par des experts reconnus dans leur domaine.",
      
      "## 4. La recherche vocale et conversationnelle\n\nAvec la popularite croissante des assistants vocaux, optimiser pour les requetes en langage naturel devient incontournable. Pensez a integrer des questions-reponses naturelles dans votre contenu.",
      
      "## 5. Le SEO local renforce\n\nPour les entreprises locales, l'optimisation de votre fiche Google Business Profile et les avis clients sont des leviers de visibilite majeurs.",
      
      "## 6. Le contenu video\n\nYouTube reste le deuxieme moteur de recherche au monde. Integrer une strategie video a votre SEO peut significativement augmenter votre visibilite.",
      
      "## 7. Les donnees structurees\n\nL'implementation de schema markup permet aux moteurs de recherche de mieux comprendre votre contenu et d'afficher des rich snippets attractifs.",
      
      "## 8. La securite et HTTPS\n\nUn site securise n'est plus une option mais une necessite. Google penalise les sites non securises dans ses classements.",
      
      "## 9. L'optimisation mobile-first\n\nAvec l'indexation mobile-first, votre site doit offrir une experience impeccable sur smartphone avant tout autre appareil.",
      
      "## 10. Le link building qualitatif\n\nLa qualite des backlinks prime sur la quantite. Concentrez-vous sur l'obtention de liens depuis des sources autoritaires et pertinentes dans votre secteur.",
      
      "## Conclusion\n\nLe SEO en 2024 necessite une approche holistique combinant excellence technique, contenu de qualite et experience utilisateur optimale. Chez ReBoosty, nous accompagnons nos clients dans l'implementation de ces strategies pour maximiser leur visibilite en ligne."
    ],
    category: "SEO",
    author: "Lucas Martin",
    authorRole: "Expert SEO",
    authorBio: "Lucas est expert SEO chez ReBoosty depuis 5 ans. Certifie Google Analytics et Google Ads, il accompagne les entreprises dans leur strategie de visibilite organique.",
    date: "15 Mars 2024",
    readTime: "5 min",
    tags: ["SEO", "Google", "Algorithme", "Tendances", "2024"],
    color: "bg-blue-500",
  },
  "strategie-social-media-efficace": {
    title: "Comment creer une strategie social media efficace",
    excerpt: "Les etapes cles pour developper une presence impactante sur les reseaux sociaux et engager votre audience.",
    content: [
      "Les reseaux sociaux sont devenus un canal de communication incontournable pour les marques. Mais comment se demarquer dans un ocean de contenus ? Voici notre guide complet pour creer une strategie social media qui fonctionne.",
      
      "## Definir vos objectifs\n\nAvant de vous lancer, identifiez clairement ce que vous voulez accomplir : notoriete de marque, generation de leads, ventes directes, service client... Vos objectifs guideront toutes vos decisions.",
      
      "## Connaitre votre audience\n\nCreez des personas detailles de votre audience cible. Quels reseaux utilisent-ils ? Quand sont-ils actifs ? Quel type de contenu les interesse ?",
      
      "## Choisir les bonnes plateformes\n\nInutile d'etre present partout. Concentrez-vous sur 2-3 plateformes ou votre audience est la plus active et ou votre contenu peut briller.",
      
      "## Creer un calendrier editorial\n\nPlanifiez vos publications a l'avance pour maintenir une presence constante et coherente. Variez les formats : images, videos, stories, lives...",
      
      "## Engager votre communaute\n\nLes reseaux sociaux sont bidirectionnels. Repondez aux commentaires, posez des questions, creez des sondages. L'engagement genere de l'engagement.",
      
      "## Mesurer et optimiser\n\nAnalysez regulierement vos performances. Quels contenus fonctionnent le mieux ? A quelles heures ? Ajustez votre strategie en consequence.",
      
      "## Conclusion\n\nUne strategie social media efficace demande du temps et de la coherence. N'hesitez pas a faire appel a des experts pour maximiser votre impact."
    ],
    category: "Social Media",
    author: "Emma Richard",
    authorRole: "Social Media Manager",
    authorBio: "Emma gere les strategies social media de nos clients depuis 4 ans. Passionnee par les nouvelles tendances, elle aide les marques a creer des communautes engagees.",
    date: "12 Mars 2024",
    readTime: "7 min",
    tags: ["Instagram", "TikTok", "Engagement", "Strategie"],
    color: "bg-pink-500",
  },
}

const relatedPosts = [
  {
    slug: "seo-local-commerces",
    title: "SEO Local : boostez votre commerce de proximite",
    category: "SEO",
    date: "25 Fevrier 2024",
    color: "bg-blue-500",
  },
  {
    slug: "reels-instagram-engagement",
    title: "Reels Instagram : multipliez votre engagement",
    category: "Social Media",
    date: "20 Fevrier 2024",
    color: "bg-pink-500",
  },
  {
    slug: "google-ads-roi-maximum",
    title: "Maximiser votre ROI avec Google Ads",
    category: "Publicite",
    date: "5 Mars 2024",
    color: "bg-amber-500",
  },
]

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const { slug } = await params
  const article = articles[slug]
  
  if (!article) {
    return {
      title: "Article non trouve | ReBoosty",
    }
  }
  
  return {
    title: `${article.title} | Blog ReBoosty`,
    description: article.excerpt,
  }
}

export default async function BlogArticlePage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const article = articles[slug]
  
  if (!article) {
    return (
      <>
        <Header variant="solid" />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-secondary mb-4">Article non trouve</h1>
            <p className="text-muted-foreground mb-8">L&apos;article que vous recherchez n&apos;existe pas.</p>
            <Button asChild className="bg-primary hover:bg-primary-hover text-white rounded-full">
              <Link href="/blog">Retour au blog</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header variant="solid" />
      <main>
        {/* Article Header */}
        <section className={`${article.color} pt-32 pb-20`}>
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-white/70 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-white">{article.category}</span>
            </nav>

            {/* Back Link */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux articles
            </Link>

            {/* Category Badge */}
            <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium mb-6">
              {article.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-4xl text-balance">
              {article.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-white/80 mb-8 max-w-2xl">
              {article.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold">
                  {article.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-white font-medium">{article.author}</p>
                  <p className="text-white/60 text-sm">{article.authorRole}</p>
                </div>
              </div>
              <span className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {article.readTime} de lecture
              </span>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-[1fr_300px] gap-12 max-w-5xl mx-auto">
              {/* Main Content */}
              <article className="prose prose-lg max-w-none">
                {article.content.map((paragraph, index) => {
                  if (paragraph.startsWith("## ")) {
                    const heading = paragraph.replace("## ", "").split("\n")[0]
                    const content = paragraph.split("\n").slice(1).join("\n")
                    return (
                      <div key={index} className="mb-8">
                        <h2 className="text-2xl font-bold text-secondary mb-4">{heading}</h2>
                        <p className="text-muted-foreground leading-relaxed">{content}</p>
                      </div>
                    )
                  }
                  return (
                    <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                      {paragraph}
                    </p>
                  )
                })}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-border">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Author Bio */}
                <div className="bg-muted rounded-2xl p-6 mt-12">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-white text-xl font-semibold shrink-0">
                      {article.author.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary mb-1">{article.author}</h3>
                      <p className="text-primary text-sm mb-2">{article.authorRole}</p>
                      <p className="text-muted-foreground text-sm">{article.authorBio}</p>
                    </div>
                  </div>
                </div>
              </article>

              {/* Sidebar */}
              <aside className="space-y-8">
                {/* Share */}
                <div className="bg-muted rounded-2xl p-6">
                  <h3 className="font-bold text-secondary mb-4 flex items-center gap-2">
                    <Share2 className="w-5 h-5" />
                    Partager
                  </h3>
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-[#0077B5] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                      <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                      <Facebook className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Related Posts */}
                <div className="bg-muted rounded-2xl p-6">
                  <h3 className="font-bold text-secondary mb-4">Articles similaires</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="block group"
                      >
                        <div className={`${post.color} h-2 rounded-full mb-2`} />
                        <span className="text-xs text-muted-foreground">{post.category}</span>
                        <h4 className="font-medium text-secondary group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-secondary rounded-2xl p-6 text-white">
                  <h3 className="font-bold mb-2">Besoin d&apos;aide ?</h3>
                  <p className="text-white/80 text-sm mb-4">
                    Nos experts sont la pour vous accompagner dans votre strategie digitale.
                  </p>
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary-hover text-white rounded-full"
                  >
                    <Link href="/contact">
                      Nous contacter
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* More Articles */}
        <section className="py-16 bg-background-alt">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-secondary">Continuez votre lecture</h2>
              <Button
                asChild
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white rounded-full"
              >
                <Link href="/blog">
                  Tous les articles
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <div className={`aspect-[16/9] ${post.color}`} />
                  <div className="p-6">
                    <span className="text-sm text-muted-foreground">{post.category} - {post.date}</span>
                    <h3 className="font-bold text-secondary mt-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

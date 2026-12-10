import Link from "next/link"
import Image from "next/image"
import { philosophers } from "@/lib/philosophers"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero, SiteFooter, SiteHeader } from "@/components/site-chrome"

export default function TimelinePage() {
  const presocraticos = philosophers
    .filter((p) => p.schoolOfThought === "Presocrático")
    .sort((a, b) => a.birthYear - b.birthYear)
  const socraticos = philosophers
    .filter((p) => p.schoolOfThought !== "Presocrático")
    .sort((a, b) => a.birthYear - b.birthYear)

  const CategorySection = ({ title, philosophers: phils }: { title: string; philosophers: typeof philosophers }) => (
    <div className="space-y-8">
      <div className="relative">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center">{title}</h2>

        {/* Grid layout with cards - cleaner than vertical timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phils.map((philosopher) => (
            <Link
              key={philosopher.id}
              href={`/filosofos/${philosopher.id}`}
              className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Card className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
                {/* Image container */}
                {philosopher.image && (
                  <div className="relative w-full h-56 flex items-center justify-center bg-card/5">
                    {
                      // Some hosts (bing, pinimg, drive) may reject Next's image proxy. Use unoptimized to let browser load directly.
                    }
                    <Image
                      src={philosopher.image || "/placeholder.svg"}
                      alt={philosopher.name}
                      fill
                      className="object-contain"
                      unoptimized={/tse2\.mm\.bing\.net|i\.pinimg\.com|drive\.google\.com/.test(
                        philosopher.image
                      )}
                    />
                  </div>
                )}

                {/* Content */}
                <CardHeader className="space-y-2 pb-2">
                  <CardTitle className="text-primary text-xl line-clamp-2">{philosopher.name}</CardTitle>
                  <CardDescription className="text-sm font-semibold">{philosopher.period}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 flex-1 flex flex-col">
                  {/* Main Ideas */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">Ideas Clave</h4>
                    <div className="flex flex-wrap gap-1">
                      {philosopher.mainIdeas.slice(0, 2).map((idea, i) => (
                        <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full truncate">
                          {idea}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="mt-auto inline-flex min-h-10 w-full items-center justify-center rounded-full border border-primary/20 bg-primary/5 px-4 text-xs font-semibold text-primary transition-colors group-hover:bg-primary/10">
                    Ver Perfil Completo →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader activePage="timeline" />
      <PageHero
        eyebrow="Recorre la historia"
        title="Línea del Tiempo Filosófica"
        description="Explora a los grandes filósofos divididos en sus períodos históricos principales"
      />

      {/* Categories */}
      <section className="mx-auto w-full max-w-7xl space-y-16 px-4 py-10 sm:px-6 md:space-y-20 md:py-16 lg:px-8">
        {/* Presocráticos */}
        <CategorySection title="Filósofos Presocráticos" philosophers={presocraticos} />

        {/* Socráticos */}
        <CategorySection title="Filósofos Socráticos" philosophers={socraticos} />
      </section>

      <SiteFooter />
    </main>
  )
}

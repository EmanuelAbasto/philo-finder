import Link from "next/link"
import { ArrowDown, ArrowRight, BookOpen, Landmark, Sparkles, UsersRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { philosophers } from "@/lib/philosophers"
import { RotatingQuote } from "@/components/rotating-quote"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"

const features = [
  {
    title: "Línea del Tiempo Interactiva",
    description:
      "Visualiza la evolución del pensamiento filosófico a través de los siglos de forma interactiva e intuitiva.",
    icon: Landmark,
    href: "/linea-temporal",
    number: "01",
  },
  {
    title: "Perfiles de Filósofos",
    description:
      "Conoce la vida, el pensamiento principal y las contribuciones de los grandes maestros del pensamiento.",
    icon: UsersRound,
    href: "/linea-temporal",
    number: "02",
  },
  {
    title: "Obras Principales",
    description:
      "Descubre las obras más influyentes y cómo han transformado nuestra comprensión del mundo.",
    icon: BookOpen,
    href: "/linea-temporal",
    number: "03",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader activePage="home" />

      <section className="greek-hero relative isolate flex min-h-[640px] items-center overflow-hidden px-4 py-16 text-primary-foreground sm:px-6 md:min-h-[710px] md:py-20">
        <div className="hero-glow pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="decorative-float pointer-events-none absolute -right-16 top-24 -z-10 hidden h-[500px] w-[430px] text-accent/20 lg:block" aria-hidden="true">
          <svg viewBox="0 0 260 360" fill="none" className="h-full w-full" role="presentation">
            <path d="M34 83 130 22l96 61H34Z" fill="currentColor" />
            <path d="M43 91h174v22H43zM52 122h24v174H52zM118 122h24v174h-24zM184 122h24v174h-24zM39 300h182v24H39zM25 332h210v16H25z" fill="currentColor" />
            <path d="M34 83 130 22l96 61M43 113h174M39 300h182M25 332h210" stroke="currentColor" strokeWidth="5" />
          </svg>
        </div>
        <div className="decorative-float pointer-events-none absolute left-[6%] top-[22%] -z-10 select-none font-serif text-7xl text-primary-foreground/10 sm:text-9xl" aria-hidden="true">Φ</div>
        <div className="decorative-float pointer-events-none absolute bottom-14 right-[14%] -z-10 select-none font-serif text-6xl text-accent/20 [animation-delay:1.2s]" aria-hidden="true">☼</div>

        <div className="hero-enter mx-auto w-full max-w-7xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-primary-foreground/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Filosofía occidental · Antigua Grecia
          </div>
          <h1 className="font-serif text-6xl font-semibold tracking-tight text-primary-foreground drop-shadow-sm sm:text-7xl md:text-8xl lg:text-9xl">Philo-Finder</h1>
          <p className="mt-4 font-serif text-2xl text-accent sm:text-3xl md:text-4xl">Buscando tu filosofía</p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-primary-foreground/85 sm:text-lg">
            Un viaje por las preguntas, las ideas y las voces que dieron forma al pensamiento occidental.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Button asChild size="lg" className="group min-h-12 w-full bg-accent px-6 text-accent-foreground shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-1 hover:bg-accent/90 focus-visible:ring-2 focus-visible:ring-primary-foreground sm:w-auto">
              <Link href="/linea-temporal">
                Ver Línea del Tiempo <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-12 w-full border-primary-foreground/60 bg-primary-foreground/5 px-6 text-primary-foreground transition duration-300 hover:-translate-y-1 hover:border-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-accent sm:w-auto">
              <Link href="/sobre-nosotros">
                Conoce Nuestro Proyecto
              </Link>
            </Button>
          </div>

          <div className="mt-12 sm:mt-14">
            <RotatingQuote />
          </div>
          <a href="#explora" className="mt-8 inline-flex items-center gap-2 text-sm text-primary-foreground/70 transition hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" aria-label="Desplazarse para explorar el sitio">
            Explora el sitio <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="explora" className="relative bg-background px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground">Un mapa de ideas</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-primary sm:text-4xl">Lo que encontrarás</h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">Recorre la historia de la filosofía a través de sus pensadores, sus obras y sus grandes preguntas.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Link key={feature.number} href={feature.href} className="feature-card group rounded-2xl border border-border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm text-accent-foreground">{feature.number} / 03</span>
                    <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-serif text-xl font-semibold text-primary sm:text-2xl">{feature.title}</h3>
                  <p className="mt-3 min-h-[72px] leading-7 text-muted-foreground">{feature.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Explorar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary px-4 py-14 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground">Conoce sus ideas</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-primary sm:text-3xl">Filósofos disponibles</h2>
            </div>
            <Link href="/linea-temporal" className="hidden items-center gap-2 text-sm font-semibold text-primary hover:underline sm:inline-flex">Ver línea del tiempo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="scrollbar-hide flex snap-x gap-3 overflow-x-auto pb-2" aria-label="Perfiles de filósofos">
            {philosophers.map((philosopher) => (
              <Link key={philosopher.id} href={`/filosofos/${philosopher.id}`} className="group min-w-[205px] snap-start rounded-2xl border border-border bg-card px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-w-[230px]">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">{philosopher.period}</span>
                <span className="mt-2 block font-serif text-lg font-semibold text-primary group-hover:text-accent-foreground">{philosopher.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{philosopher.era.replace("Antigua Grecia - ", "")}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary px-4 py-14 text-center text-primary-foreground sm:px-6 md:py-20">
        <div className="mx-auto max-w-4xl space-y-5">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Comienza tu viaje filosófico</h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
            Explora pensadores desde Sócrates, Platón y Aristóteles hasta los filósofos presocráticos en una experiencia interactiva.
          </p>
          <Button asChild size="lg" className="mt-2 min-h-12 bg-accent px-6 text-accent-foreground transition duration-300 hover:-translate-y-1 hover:bg-accent/90 focus-visible:ring-2 focus-visible:ring-primary-foreground">
            <Link href="/linea-temporal">Ir a la Línea del Tiempo</Link>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

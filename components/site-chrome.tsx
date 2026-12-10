import Link from "next/link"

type ActivePage = "home" | "timeline" | "about"

const navigation = [
  { href: "/", label: "Inicio", page: "home" },
  { href: "/linea-temporal", label: "Línea del Tiempo", page: "timeline" },
  { href: "/sobre-nosotros", label: "Sobre Nosotros", page: "about" },
] as const

export function SiteHeader({ activePage }: { activePage: ActivePage }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link
          href="/"
          aria-label="Philo-Finder — Inicio"
          aria-current={activePage === "home" ? "page" : undefined}
          className="shrink-0 font-serif text-lg font-bold tracking-tight text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-ring sm:text-2xl"
        >
          Philo-Finder
        </Link>
        <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-2">
          {navigation.map((item) => {
            const isActive = activePage === item.page

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-2.5 py-2 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:px-4 sm:text-sm ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary hover:text-primary"
                } ${item.page === "home" ? "hidden sm:inline-flex" : "inline-flex"}`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  badges,
}: {
  eyebrow: string
  title: string
  description: string
  badges?: string[]
}) {
  return (
    <section className="page-hero relative isolate overflow-hidden px-4 py-14 text-primary-foreground sm:px-6 sm:py-16 md:py-20">
      <div className="page-hero-decoration pointer-events-none absolute -right-16 -top-28 -z-10 h-80 w-80 rounded-full border border-accent/30" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">{description}</p>
          {badges && badges.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Datos del filósofo">
              {badges.map((badge) => (
                <li key={badge} className="rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-sm font-medium text-primary-foreground">
                  {badge}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-primary py-8 text-center text-primary-foreground sm:py-10">
      <div className="mx-auto max-w-7xl space-y-2 px-4 sm:px-6 lg:px-8">
        <p className="font-serif text-lg font-semibold">Filosofía Occidental - Exploración educativa del pensamiento filosófico</p>
        <p className="text-sm text-primary-foreground/75">
          Recursos creados por estudiantes de la ESFM &quot;Manuel Ascencio Villarroel&quot;
        </p>
      </div>
    </footer>
  )
}

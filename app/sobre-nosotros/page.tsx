import Link from "next/link"
import { aboutUsData } from "@/lib/philosophers"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero, SiteFooter, SiteHeader } from "@/components/site-chrome"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader activePage="about" />
      <PageHero
        eyebrow="El proyecto"
        title="¿Quiénes Somos?"
        description="Educadores comprometidos con la filosofía y el pensamiento crítico"
      />

      {/* Main Content */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Organization */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Nuestra Organización</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.organization}</p>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Misión</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.mission}</p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Visión</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.vision}</p>
              </CardContent>
            </Card>

            {/* Objective */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Objetivo</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.objective}</p>
              </CardContent>
            </Card>

            {/* Justification */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Justificación del Proyecto</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.justification}</p>
              </CardContent>
            </Card>

            {/* Importance */}
            <Card className="bg-accent/5 border-accent/30">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Importancia de la Filosofía en la Educación</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.importance}</p>
              </CardContent>
            </Card>

            {/* Commitment */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Nuestro Compromiso</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.commitment}</p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Valores que nos Representan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {aboutUsData.values.map((value, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10"
                    >
                      <span className="text-accent font-bold">●</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Final Message */}
            <Card className="bg-primary/5 border-primary/30 border-2">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Mensaje Final</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>{aboutUsData.finalMessage}</p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Contact */}
          <div className="space-y-6">
            {/* Contacts Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary mb-4">Equipo de Contacto</h3>

              {/* First Contact */}
              <Card className="bg-card border-accent/30 border-2">
                <CardHeader>
                  <CardTitle className="text-primary text-lg">{aboutUsData.contact.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-accent-foreground uppercase tracking-wider mb-1">Teléfono</p>
                    <p className="text-sm text-muted-foreground">{aboutUsData.contact.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-accent-foreground uppercase tracking-wider mb-1">Correo</p>
                    <p className="text-sm text-muted-foreground break-all">{aboutUsData.contact.email}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-accent-foreground uppercase tracking-wider mb-1">Facebook</p>
                    <a
                      href={aboutUsData.contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      Ver Perfil
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Second Contact */}
              {aboutUsData.secondContact && (
                <Card className="bg-card border-accent/30 border-2">
                  <CardHeader>
                    <CardTitle className="text-primary text-lg">{aboutUsData.secondContact.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-accent-foreground uppercase tracking-wider mb-1">Teléfono</p>
                      <p className="text-sm text-muted-foreground">{aboutUsData.secondContact.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-accent-foreground uppercase tracking-wider mb-1">Correo</p>
                      <p className="text-sm text-muted-foreground break-all">{aboutUsData.secondContact.email}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-accent-foreground uppercase tracking-wider">Redes Sociales</p>
                      <div className="flex gap-2 flex-wrap">
                        {aboutUsData.secondContact.facebook && (
                          <a
                            href={aboutUsData.secondContact.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            Facebook
                          </a>
                        )}
                        {aboutUsData.secondContact.instagram && (
                          <a
                            href={aboutUsData.secondContact.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            Instagram
                          </a>
                        )}
                        {aboutUsData.secondContact.tiktok && (
                          <a
                            href={aboutUsData.secondContact.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            TikTok
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Navigation */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary text-lg">Navegación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button asChild variant="outline" className="w-full justify-start text-left border-primary/20 bg-transparent text-primary">
                  <Link href="/linea-temporal">
                    → Línea del Tiempo
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start text-left border-primary/20 bg-transparent text-primary">
                  <Link href="/">
                    → Volver al Inicio
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </main>
  )
}

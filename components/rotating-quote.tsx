"use client"

import { useEffect, useState } from "react"

const quotes = [
  { text: "Solo sé que nada sé.", philosopher: "Sócrates" },
  { text: "Nadie se baña dos veces en el mismo río.", philosopher: "Heráclito" },
  { text: "El principio es la parte más importante del trabajo.", philosopher: "Platón" },
  { text: "La virtud está en el término medio.", philosopher: "Aristóteles" },
  { text: "El principio de todas las cosas es el agua.", philosopher: "Tales de Mileto" },
]

export function RotatingQuote() {
  const [activeQuote, setActiveQuote] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const interval = window.setInterval(() => {
      setActiveQuote((current) => (current + 1) % quotes.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <figure className="quote-enter mx-auto max-w-2xl border-t border-primary-foreground/20 pt-6 text-center">
      <blockquote className="font-serif text-xl italic leading-relaxed text-primary-foreground sm:text-2xl" aria-live="polite">
        “{quotes[activeQuote].text}”
      </blockquote>
      <figcaption className="mt-3 text-sm font-semibold tracking-wide text-accent">
        — {quotes[activeQuote].philosopher}
      </figcaption>
    </figure>
  )
}

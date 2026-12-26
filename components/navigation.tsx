'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#sortiment', label: 'Sortiment' },
  { href: '#geschenkideen', label: 'Geschenkideen' },
  { href: '#marken', label: 'Marken' },
  { href: '#aktuelles', label: 'Aktuelles' },
  { href: '#ueber-uns', label: 'Über uns' },
  { href: '#kontakt', label: 'Kontakt' },
]

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <ShoppingBag className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">Pinocchio</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1" aria-label="Hauptnavigation">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollTo('#kontakt')}
                className="hidden md:inline-flex items-center px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
              >
                Kontakt
              </button>

              <button
                className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors text-foreground"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-background/98 backdrop-blur-md border-b border-border shadow-lg md:hidden"
          >
            <nav
              className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
              aria-label="Mobilnavigation"
            >
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left px-4 py-3 text-base font-medium text-foreground hover:bg-secondary rounded-xl transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('#kontakt')}
                className="mt-2 px-4 py-3 rounded-xl bg-accent text-accent-foreground text-base font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Jetzt kontaktieren
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

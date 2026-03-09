import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Ubicaciones', href: '#ubicaciones' },
  { label: 'Preguntas', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt={siteConfig.businessName}
            className="h-12 w-12 rounded-full object-cover border-2 border-primary/30"
          />
          <div className="hidden sm:block">
            <p className={`font-heading font-bold text-sm leading-tight ${scrolled ? 'text-primary-dark' : 'text-white'}`}>
              {siteConfig.businessName}
            </p>
            <p className={`text-xs ${scrolled ? 'text-text-medium' : 'text-white/80'}`}>
              {siteConfig.doctorName}
            </p>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-primary ${
                scrolled ? 'text-text-dark' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.whatsappMain}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 shadow-lg"
          >
            Agendar Cita
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-text-dark' : 'text-white'}`}
          aria-label="Menú"
        >
          {open ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-text-dark font-semibold text-lg hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsappMain}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-primary text-white text-center py-3 rounded-full font-bold hover:bg-primary-dark transition-colors"
              >
                Agendar Cita por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

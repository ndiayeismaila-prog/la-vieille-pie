import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Accueil', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Galerie', to: '/galerie' },
  { label: 'Réservation', to: '/reservation' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-16 transition-all duration-500 ${
          scrolled ? 'bg-blanc/97 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer"
          aria-label="Menu de navigation"
        >
          <span
            className={`block w-6 h-0.5 transition-all duration-300 origin-center ${
              scrolled ? 'bg-bois' : 'bg-blanc'
            } ${open ? 'rotate-45 translate-y-[7px]' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all duration-300 ${
              scrolled ? 'bg-bois' : 'bg-blanc'
            } ${open ? 'opacity-0 scale-x-0' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all duration-300 origin-center ${
              scrolled ? 'bg-bois' : 'bg-blanc'
            } ${open ? '-rotate-45 -translate-y-[7px]' : ''}`}
          />
        </button>

        <Link
          to="/"
          className={`font-titre text-lg transition-colors duration-300 ${
            scrolled ? 'text-brique' : 'text-blanc'
          }`}
        >
          La Vieille Pie
        </Link>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100]"
          >
            {/* Fond principal — sombre et opaque */}
            <div className="absolute inset-0 bg-bois/95 backdrop-blur-md" />

            {/* Dégradé décoratif haut gauche */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-brique/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

            {/* Dégradé décoratif bas droite */}
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-or/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            {/* Contenu centré */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">

              {/* Bouton fermer */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-6 right-8 text-blanc/50 hover:text-blanc transition-colors duration-200 text-4xl leading-none"
              >
                ×
              </button>

              {/* Liens de navigation */}
              <nav className="flex flex-col items-center gap-6 md:gap-8">
                {links.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ delay: i * 0.07, duration: 0.4, ease: 'easeOut' }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className="font-titre text-5xl md:text-7xl text-blanc/90 hover:text-or transition-colors duration-200 tracking-wide block"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Infos bas de page */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-10 flex flex-col items-center gap-2"
              >
                <p className="font-corps text-xs tracking-[0.2em] uppercase text-blanc/30">
                  24 rue Pajol · Paris 18ème
                </p>
                <p className="font-corps text-xs text-blanc/20">
                  Lun–Ven 8h–minuit · Sam–Dim 9h–minuit
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

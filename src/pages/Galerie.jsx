import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { GALERIE } from '../data/galerie'

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=60&fit=crop'

export default function Galerie() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [touchStartX, setTouchStartX] = useState(null)

  const isOpen = lightboxIndex !== null

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i > 0 ? i - 1 : GALERIE.length - 1))
  }, [])

  const next = useCallback(() => {
    setLightboxIndex((i) => (i < GALERIE.length - 1 ? i + 1 : 0))
  }, [])

  const close = useCallback(() => setLightboxIndex(null), [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, prev, next])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* HERO */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: '50vh' }}
      >
        <img
          src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1600&q=85&fit=crop"
          alt="Galerie"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { e.target.src = FALLBACK_IMG }}
        />
        <div className="absolute inset-0 bg-bois/60" />
        <div className="relative z-10 text-center">
          <nav className="text-blanc/50 text-sm mb-4 font-corps">
            <Link to="/" className="hover:text-blanc transition-colors">Accueil</Link>
            <span className="mx-2">·</span>
            <span className="text-blanc">Galerie</span>
          </nav>
          <h1 className="font-titre text-6xl md:text-7xl text-blanc font-light">Galerie</h1>
        </div>
      </section>

      {/* GRILLE */}
      <section className="py-16 px-4 md:px-6 bg-blanc">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-w-5xl mx-auto">
          {GALERIE.map((photo, index) => (
            <div
              key={photo.id}
              className="aspect-square overflow-hidden cursor-pointer"
              onClick={() => setLightboxIndex(index)}
            >
              <motion.img
                src={photo.url}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                onError={(e) => { e.target.src = FALLBACK_IMG }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[300] bg-black/96 flex items-center justify-center"
            onClick={close}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return
              const diff = touchStartX - e.changedTouches[0].clientX
              if (Math.abs(diff) > 50) {
                if (diff > 0) next()
                else prev()
              }
              setTouchStartX(null)
            }}
          >
            {/* Bouton fermer */}
            <button
              onClick={close}
              className="absolute top-4 right-6 text-blanc/60 hover:text-blanc text-3xl z-10 transition-colors"
            >
              ×
            </button>

            {/* Bouton prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 md:left-8 text-blanc/60 hover:text-blanc text-4xl z-10 transition-colors select-none"
            >
              ‹
            </button>

            {/* Image */}
            <motion.img
              key={lightboxIndex}
              src={GALERIE[lightboxIndex].url}
              alt={GALERIE[lightboxIndex].alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl max-h-[85vh] object-contain px-16 md:px-20"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => { e.target.src = FALLBACK_IMG }}
            />

            {/* Bouton next */}
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 md:right-8 text-blanc/60 hover:text-blanc text-4xl z-10 transition-colors select-none"
            >
              ›
            </button>

            {/* Compteur */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-corps text-blanc/40 text-sm">
              {lightboxIndex + 1} / {GALERIE.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

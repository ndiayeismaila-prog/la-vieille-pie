import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function WelcomePopup() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('popup_shown')) return
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    setVisible(false)
    sessionStorage.setItem('popup_shown', '1')
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center px-4"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-blanc max-w-sm w-full rounded-sm p-10 relative shadow-2xl text-center"
          >
            <button
              onClick={close}
              className="absolute top-4 right-5 text-texte-clair hover:text-bois text-2xl transition-colors"
            >
              ×
            </button>

            <span className="section-label">Bienvenue</span>

            <h2 className="font-titre text-3xl text-brique mb-3">La Vieille Pie</h2>

            <p className="font-corps text-texte-moyen text-sm leading-relaxed mb-6">
              Brunch dominical tous les dimanches
              <br />
              <strong className="text-brique">Formule complète · 22€</strong>
              <br />
              De 10h à 15h
            </p>

            <Link
              to="/menu"
              onClick={close}
              className="btn-primary inline-block w-full text-center mb-3"
            >
              Voir le menu
            </Link>

            <button
              onClick={close}
              className="font-corps text-xs text-texte-clair hover:text-bois transition-colors tracking-wide"
            >
              Non merci
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

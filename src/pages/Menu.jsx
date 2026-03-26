import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MENU } from '../data/menu'

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=60&fit=crop'

const TABS = [
  { id: 'plats', label: 'Plats' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'brunch', label: 'Brunch' },
]

function ItemRow({ item }) {
  return (
    <div className="flex items-center gap-5 py-5 border-b border-creme last:border-0">
      <img
        src={item.image}
        alt={item.nom}
        className="w-20 h-20 rounded-sm object-cover flex-shrink-0"
        onError={(e) => { e.target.src = FALLBACK_IMG }}
        loading="lazy"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-corps font-semibold text-bois">{item.nom}</h3>
        <p className="font-corps text-sm text-texte-clair mt-1">{item.description}</p>
      </div>
      <span className="font-titre text-2xl text-brique ml-auto flex-shrink-0">{item.prix}</span>
    </div>
  )
}

function PlatsTab() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 md:px-6">
      {MENU.plats.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  )
}

function BoissonTab() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 md:px-6">
      {MENU.boissons.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  )
}

function BrunchTab() {
  return (
    <div className="py-12 px-4 md:px-6 flex justify-center">
      <div className="bg-creme rounded-sm p-8 md:p-12 max-w-lg w-full text-center">
        <span className="bg-or/15 text-bois font-corps text-xs tracking-widest uppercase px-4 py-1.5 rounded-full inline-block">
          Dimanche uniquement
        </span>
        <h2 className="font-titre text-4xl md:text-5xl text-brique mt-4 mb-2">Brunch Dominical</h2>
        <span className="font-titre text-6xl md:text-7xl text-brique/90 block">22€</span>
        <p className="font-corps text-texte-moyen text-sm mt-2">Tous les dimanches · 10h — 15h</p>

        <div className="border-t border-brique/15 my-6" />

        <ul className="space-y-3 text-left">
          {MENU.brunch.inclus.map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="text-or font-bold flex-shrink-0">✓</span>
              <span className="font-corps text-sm text-texte-moyen">{item}</span>
            </li>
          ))}
        </ul>

        <img
          src={MENU.brunch.image}
          alt="Brunch dominical"
          className="mt-8 w-full h-56 object-cover rounded-sm"
          onError={(e) => { e.target.src = FALLBACK_IMG }}
        />
      </div>
    </div>
  )
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState('plats')

  return (
    <>
      {/* HERO */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: '60vh' }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85&fit=crop"
          alt="Notre carte"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { e.target.src = FALLBACK_IMG }}
        />
        <div className="absolute inset-0 bg-bois/65" />
        <div className="relative z-10 text-center">
          <nav className="text-blanc/50 text-sm mb-4 font-corps">
            <Link to="/" className="hover:text-blanc transition-colors">Accueil</Link>
            <span className="mx-2">·</span>
            <span className="text-blanc">Notre carte</span>
          </nav>
          <h1 className="font-titre text-6xl md:text-7xl text-blanc font-light">Notre Carte</h1>
        </div>
      </section>

      {/* ONGLETS */}
      <div className="sticky top-16 z-40 bg-blanc shadow-sm">
        <div className="max-w-3xl mx-auto flex px-4 md:px-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 font-corps text-sm tracking-wider py-4 transition-all duration-200 border-b-2 ${
                activeTab === tab.id
                  ? 'bg-brique text-blanc border-brique'
                  : 'text-texte-moyen hover:text-brique border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENU */}
      <div className="bg-blanc min-h-[60vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'plats' && <PlatsTab />}
            {activeTab === 'boissons' && <BoissonTab />}
            {activeTab === 'brunch' && <BrunchTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

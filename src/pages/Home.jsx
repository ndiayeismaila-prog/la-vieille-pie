import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown } from 'lucide-react'
import HorairesIndicator from '../components/HorairesIndicator'
import SEO from '../components/SEO'
import { MENU } from '../data/menu'

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=60&fit=crop'

const AVIS = [
  {
    texte: 'Un vrai bar de quartier. Ambiance super, bière maison excellente.',
    auteur: 'Thomas B.',
    initiale: 'T',
    note: 5,
  },
  {
    texte: 'Brunch délicieux ! Cadre chaleureux, service souriant.',
    auteur: 'Marie L.',
    initiale: 'M',
    note: 5,
  },
  {
    texte: "Notre adresse préférée du 18ème. Terrasse top l'été.",
    auteur: 'Sophie D.',
    initiale: 'S',
    note: 4,
  },
  {
    texte: "Cuisine généreuse et sans chichis. Exactement ce qu'on cherche.",
    auteur: 'Jean M.',
    initiale: 'J',
    note: 5,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

function AvisCard({ avis }) {
  return (
    <div className="bg-blanc p-8 shadow-sm card-hover">
      <div className="text-or text-lg mb-4">
        {'★'.repeat(avis.note)}
        {'☆'.repeat(5 - avis.note)}
      </div>
      <p className="font-corps text-texte-moyen italic leading-relaxed mb-6">"{avis.texte}"</p>
      <footer className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brique/10 flex items-center justify-center">
          <span className="text-brique font-bold text-sm">{avis.initiale}</span>
        </div>
        <span className="font-corps text-sm font-medium text-bois">{avis.auteur}</span>
      </footer>
    </div>
  )
}

function MenuCard({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-blanc rounded-sm overflow-hidden card-hover shadow-sm"
    >
      <img
        src={item.image}
        alt={item.nom}
        className="h-48 object-cover w-full"
        onError={(e) => {
          e.target.src = FALLBACK_IMG
        }}
        loading="lazy"
      />
      <div className="p-5">
        <h3 className="font-corps font-semibold text-bois">{item.nom}</h3>
        <p className="font-corps text-sm text-texte-clair mt-1">{item.description}</p>
        <span className="font-titre text-2xl text-brique mt-3 block">{item.prix}</span>
      </div>
    </motion.div>
  )
}

function SectionQuiSommesNous() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="bg-creme py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-label">Notre histoire</span>
          <h2 className="section-title text-bois mb-6">Un lieu comme à la maison</h2>
          <p className="font-corps text-texte-moyen leading-relaxed mb-8">
            Depuis plus de 10 ans, La Vieille Pie est le repère du quartier Marx Dormoy. Bistrot
            le matin, coffee shop l'après-midi, bar convivial le soir. Ici tout le monde se
            connaît, les prix sont honnêtes et l'ambiance est toujours au rendez-vous.
          </p>
          <Link
            to="/menu"
            className="font-corps font-medium text-brique hover:text-brique-hover transition-colors inline-flex items-center gap-2 group"
          >
            Voir notre carte
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=85&fit=crop"
            alt="Le bar de La Vieille Pie"
            className="w-full h-96 object-cover"
            onError={(e) => {
              e.target.src = FALLBACK_IMG
            }}
          />
          <img
            src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=85&fit=crop"
            alt="Ambiance soir"
            className="w-48 h-48 object-cover absolute -bottom-6 -right-6 border-4 border-blanc shadow-lg"
            onError={(e) => {
              e.target.src = FALLBACK_IMG
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}

function SectionApercuMenu() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const items = [...MENU.plats.slice(0, 4), ...MENU.boissons.slice(0, 2)]

  return (
    <section className="bg-blanc py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title text-brique mb-2">Nos incontournables</h2>
          <p className="font-corps text-texte-moyen">Une sélection de nos meilleures adresses</p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} inView={inView} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/menu" className="btn-primary inline-block">
            Voir la carte complète
          </Link>
        </div>
      </div>
    </section>
  )
}

function SectionBrunch() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section className="bg-brique py-0" ref={ref}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="h-64 md:h-auto overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=800&q=85&fit=crop"
            alt="Brunch dominical"
            className="object-cover w-full h-full"
            onError={(e) => {
              e.target.src = FALLBACK_IMG
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="p-8 md:p-12 lg:p-16 flex flex-col justify-center"
        >
          <span className="text-or/80 font-corps text-xs tracking-[0.25em] uppercase block mb-4">
            Événement hebdomadaire
          </span>
          <h2 className="font-titre text-4xl md:text-5xl text-blanc mb-2">Brunch Dominical</h2>
          <p className="font-corps text-blanc/75 mb-6">Tous les dimanches de 10h à 15h</p>
          <span className="font-titre text-5xl md:text-6xl text-blanc/90">22€</span>

          <ul className="mt-6 space-y-2">
            {MENU.brunch.inclus.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="bg-or/60 w-1.5 h-1.5 rounded-full flex-shrink-0" />
                <p className="font-corps text-sm text-blanc/80">{item}</p>
              </li>
            ))}
          </ul>

          <Link
            to="/reservation"
            className="mt-8 bg-blanc text-brique px-8 py-3 font-corps font-medium hover:bg-creme transition-colors w-fit inline-block"
          >
            Réserver pour le brunch
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function SectionAvis() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="bg-creme py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title text-bois text-center mb-12">Ce qu'ils en pensent</h2>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AVIS.map((avis, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <AvisCard avis={avis} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <>
      <SEO
        title="La Vieille Pie — Bistrot · Coffee Shop · Bar Paris 18ème"
        description="La Vieille Pie, votre bistrot de quartier au 24 rue Pajol, Paris 18ème. Burgers maison, bière artisanale, cocktails et brunch dominical. Ouvert 7j/7 de 8h à minuit."
      />

      {/* HERO */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 scale-110"
        >
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85&fit=crop"
            alt="La Vieille Pie"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = FALLBACK_IMG
            }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-bois/60" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4"
        >
          <motion.span variants={itemVariants} className="section-label">
            Bistrot · Coffee Shop · Bar
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="font-titre text-6xl md:text-8xl lg:text-9xl text-blanc font-light leading-none mb-4"
          >
            La Vieille Pie
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="font-corps text-blanc/75 text-lg tracking-widest mb-8"
          >
            24 rue Pajol · Paris 18ème
          </motion.p>

          <motion.div variants={itemVariants} className="flex justify-center mb-10">
            <HorairesIndicator />
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="btn-outline-light">
              Voir le menu
            </Link>
            <Link to="/galerie" className="btn-outline-light">
              Notre galerie
            </Link>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <ChevronDown className="text-blanc/60 w-8 h-8 animate-bounce-slow" />
        </div>
      </section>

      <SectionQuiSommesNous />
      <SectionApercuMenu />
      <SectionBrunch />
      <SectionAvis />
    </>
  )
}

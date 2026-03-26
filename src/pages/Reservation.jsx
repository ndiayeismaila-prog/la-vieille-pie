import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import SEO from '../components/SEO'

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=60&fit=crop'

const ESPACES = [
  {
    id: 'terrasse',
    label: 'Terrasse',
    description: 'En plein air',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=200&fit=crop',
  },
  {
    id: 'interieur',
    label: 'Intérieur',
    description: 'Salle principale',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=200&fit=crop',
  },
  {
    id: 'indifferent',
    label: 'Indifférent',
    description: 'Selon disponibilité',
    image: null,
  },
]

function ProgressBar({ step }) {
  return (
    <div className="w-full bg-creme h-1 mb-10">
      <motion.div
        className="h-1 bg-brique"
        initial={{ width: 0 }}
        animate={{ width: `${(step / 4) * 100}%` }}
        transition={{ duration: 0.4 }}
      />
    </div>
  )
}

function StepLabel({ step }) {
  const labels = {
    1: 'Choisissez une date',
    2: 'Nombre de personnes · Heure',
    3: 'Vos coordonnées',
    4: 'Finaliser',
  }
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="w-7 h-7 rounded-full bg-brique text-blanc font-corps text-sm flex items-center justify-center flex-shrink-0">
        {step}
      </span>
      <span className="font-corps text-texte-moyen tracking-wide">{labels[step]}</span>
      <span className="font-corps text-texte-clair text-sm ml-auto">
        Étape {step}/4
      </span>
    </div>
  )
}

function Step1({ formData, setFormData, setStep }) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale="fr"
        selectable={true}
        selectMirror={true}
        dateClick={(info) => {
          if (new Date(info.date) < new Date(new Date().setHours(0, 0, 0, 0))) return
          setFormData((prev) => ({ ...prev, date: info.dateStr }))
          setStep(2)
        }}
        validRange={{ start: new Date() }}
        headerToolbar={{
          left: 'prev',
          center: 'title',
          right: 'next',
        }}
        height="auto"
        dayCellClassNames={(arg) => {
          if (arg.date < new Date(new Date().setHours(0, 0, 0, 0)))
            return ['opacity-30', 'cursor-not-allowed']
          return ['cursor-pointer', 'hover:bg-creme', 'transition-colors']
        }}
        dayCellDidMount={(info) => {
          if (formData.date && info.date.toISOString().slice(0, 10) === formData.date) {
            info.el.style.backgroundColor = 'rgba(139,58,42,0.15)'
          }
        }}
      />
    </motion.div>
  )
}

function Step2({ formData, setFormData, setStep }) {
  const dateFormatee = formData.date
    ? format(new Date(formData.date + 'T12:00:00'), 'EEEE d MMMM yyyy', { locale: fr })
    : ''

  const getCreneaux = () => {
    const now = new Date()
    const selectedDate = new Date(formData.date + 'T12:00:00')
    const isToday = selectedDate.toDateString() === now.toDateString()
    const day = selectedDate.getDay()
    const openHour = day === 0 || day === 6 ? 9 : 8
    const closeHour = 23

    const creneaux = []
    for (let h = openHour; h <= closeHour; h++) {
      for (const m of [0, 30]) {
        if (isToday) {
          const slot = new Date()
          slot.setHours(h, m, 0, 0)
          if (slot <= new Date(now.getTime() + 60 * 60 * 1000)) continue
        }
        creneaux.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
      }
    }
    return creneaux
  }

  const creneaux = getCreneaux()

  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <p className="font-corps text-texte-moyen mb-8">
        Réservation pour le{' '}
        <strong className="text-brique">{dateFormatee}</strong>
      </p>

      {/* Nombre de personnes */}
      <h3 className="font-corps font-semibold text-bois mb-4">Combien de personnes ?</h3>
      <div className="grid grid-cols-5 gap-3 mb-4">
        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setFormData((prev) => ({ ...prev, personnes: n }))}
            className={`aspect-square rounded-sm font-corps font-medium text-lg transition-all ${
              formData.personnes === n
                ? 'bg-brique text-blanc shadow-md'
                : 'bg-creme text-bois hover:bg-brique/10'
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-4 mb-10">
        <span className="font-corps text-sm text-texte-clair">Autre nombre :</span>
        <input
          type="number"
          min="1"
          max="200"
          placeholder="Ex: 25"
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, personnes: parseInt(e.target.value) || null }))
          }
          className="border-b border-brique/30 bg-transparent font-corps text-bois px-2 py-1 w-20 focus:border-brique outline-none"
        />
      </div>

      {/* Créneaux horaires */}
      {formData.personnes && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="font-corps font-semibold text-bois mb-4">À quelle heure ?</h3>
          {creneaux.length === 0 ? (
            <p className="font-corps text-texte-clair text-sm">
              Aucun créneau disponible pour aujourd'hui. Veuillez choisir une autre date.
            </p>
          ) : (
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
              {creneaux.map((creneau) => (
                <button
                  key={creneau}
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, heure: creneau }))
                    setStep(3)
                  }}
                  className={`py-2.5 px-3 font-corps text-sm rounded-sm transition-all ${
                    formData.heure === creneau
                      ? 'bg-brique text-blanc'
                      : 'bg-creme text-bois hover:bg-brique/10'
                  }`}
                >
                  {creneau}
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}

      <button
        onClick={() => setStep(1)}
        className="mt-8 font-corps text-sm text-texte-clair hover:text-brique transition-colors"
      >
        ← Changer la date
      </button>
    </motion.div>
  )
}

function Step3({ formData, setFormData, setStep }) {
  const dateFormatee = formData.date
    ? format(new Date(formData.date + 'T12:00:00'), 'EEEE d MMMM', { locale: fr })
    : ''

  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-creme p-4 rounded-sm mb-8 font-corps text-sm text-texte-moyen">
        📅 {dateFormatee} · 👥 {formData.personnes} personne{formData.personnes > 1 ? 's' : ''} · 🕐 {formData.heure}
      </div>

      {/* Civilité */}
      <div className="mb-6">
        <label className="font-corps text-xs tracking-widest uppercase text-texte-clair block mb-3">
          Civilité
        </label>
        <div className="flex gap-3">
          {['M.', 'Mme', 'Autre'].map((c) => (
            <button
              key={c}
              onClick={() => setFormData((prev) => ({ ...prev, civilite: c }))}
              className={`px-4 py-2 font-corps text-sm rounded-sm transition-all ${
                formData.civilite === c
                  ? 'bg-brique text-blanc'
                  : 'bg-creme text-bois hover:bg-brique/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Prénom + Nom */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="font-corps text-xs tracking-widest uppercase text-texte-clair block mb-2">
            Prénom *
          </label>
          <input
            type="text"
            required
            value={formData.prenom}
            onChange={(e) => setFormData((prev) => ({ ...prev, prenom: e.target.value }))}
            className="border-b border-brique/20 bg-transparent font-corps text-bois py-3 px-0 w-full focus:border-brique outline-none placeholder:text-texte-clair/50"
            placeholder="Jean"
          />
        </div>
        <div>
          <label className="font-corps text-xs tracking-widest uppercase text-texte-clair block mb-2">
            Nom *
          </label>
          <input
            type="text"
            required
            value={formData.nom}
            onChange={(e) => setFormData((prev) => ({ ...prev, nom: e.target.value }))}
            className="border-b border-brique/20 bg-transparent font-corps text-bois py-3 px-0 w-full focus:border-brique outline-none placeholder:text-texte-clair/50"
            placeholder="Dupont"
          />
        </div>
      </div>

      {/* Téléphone */}
      <div className="mb-6">
        <label className="font-corps text-xs tracking-widest uppercase text-texte-clair block mb-2">
          Téléphone *
        </label>
        <div className="flex gap-3 items-end">
          <select
            value={formData.indicatif}
            onChange={(e) => setFormData((prev) => ({ ...prev, indicatif: e.target.value }))}
            className="border-b border-brique/20 bg-transparent font-corps text-bois py-3 w-28 outline-none focus:border-brique"
          >
            <option value="+33">🇫🇷 +33</option>
            <option value="+32">🇧🇪 +32</option>
            <option value="+41">🇨🇭 +41</option>
            <option value="+1">🇺🇸 +1</option>
            <option value="+44">🇬🇧 +44</option>
            <option value="+49">🇩🇪 +49</option>
            <option value="+34">🇪🇸 +34</option>
            <option value="+39">🇮🇹 +39</option>
            <option value="+212">🇲🇦 +212</option>
            <option value="+221">🇸🇳 +221</option>
            <option value="+225">🇨🇮 +225</option>
          </select>
          <input
            type="tel"
            placeholder="6 05 59 00 84"
            required
            value={formData.telephone}
            onChange={(e) => setFormData((prev) => ({ ...prev, telephone: e.target.value }))}
            className="flex-1 border-b border-brique/20 bg-transparent font-corps text-bois py-3 outline-none focus:border-brique placeholder:text-texte-clair/50"
          />
        </div>
      </div>

      {/* Email */}
      <div className="mb-8">
        <label className="font-corps text-xs tracking-widest uppercase text-texte-clair block mb-2">
          Email{' '}
          <span className="normal-case tracking-normal text-texte-clair/60">(facultatif)</span>
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          className="border-b border-brique/20 bg-transparent font-corps text-bois py-3 px-0 w-full focus:border-brique outline-none placeholder:text-texte-clair/50"
          placeholder="jean.dupont@email.com"
        />
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setStep(2)}
          className="font-corps text-sm text-texte-clair hover:text-brique transition-colors"
        >
          ← Retour
        </button>
        <button
          onClick={() => {
            if (!formData.prenom || !formData.nom || !formData.telephone) {
              toast.error('Prénom, nom et téléphone requis')
              return
            }
            setStep(4)
          }}
          className="btn-primary ml-auto"
        >
          Continuer →
        </button>
      </div>
    </motion.div>
  )
}

function Step4({ formData, setFormData, setStep, handleSubmit, loading }) {
  const dateFormatee = formData.date
    ? format(new Date(formData.date + 'T12:00:00'), 'EEEE d MMMM yyyy', { locale: fr })
    : ''

  return (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Choix espace */}
      <h3 className="font-corps font-semibold text-bois mb-4">Votre espace préféré</h3>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {ESPACES.map((espace) => (
          <button
            key={espace.id}
            onClick={() => setFormData((prev) => ({ ...prev, espace: espace.id }))}
            className={`rounded-sm overflow-hidden text-left transition-all ${
              formData.espace === espace.id ? 'ring-2 ring-brique ring-offset-2' : ''
            }`}
          >
            {espace.image ? (
              <img
                src={espace.image}
                alt={espace.label}
                className="w-full h-24 object-cover"
                onError={(e) => { e.target.src = FALLBACK_IMG }}
              />
            ) : (
              <div className="w-full h-24 bg-creme flex items-center justify-center">
                <span className="text-3xl">✨</span>
              </div>
            )}
            <div className="p-2 bg-blanc">
              <p className="font-corps font-semibold text-bois text-sm">{espace.label}</p>
              <p className="font-corps text-texte-clair text-xs">{espace.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Note spéciale */}
      <h3 className="font-corps font-semibold text-bois mb-2">Note spéciale</h3>
      <textarea
        placeholder="Allergie, occasion spéciale, demande particulière..."
        rows={3}
        value={formData.note}
        onChange={(e) => setFormData((prev) => ({ ...prev, note: e.target.value }))}
        className="w-full border border-creme bg-blanc font-corps text-bois text-sm p-4 rounded-sm resize-none focus:border-brique outline-none placeholder:text-texte-clair/50 mt-2 mb-8"
      />

      {/* Récapitulatif */}
      <div className="bg-creme p-6 rounded-sm mb-8">
        <h3 className="font-corps font-semibold text-bois mb-4">Récapitulatif</h3>
        <ul className="space-y-2 font-corps text-sm text-texte-moyen">
          <li>📅 Date : <span className="text-bois font-medium">{dateFormatee}</span></li>
          <li>👥 Personnes : <span className="text-bois font-medium">{formData.personnes}</span></li>
          <li>🕐 Heure : <span className="text-bois font-medium">{formData.heure}</span></li>
          <li>📍 Espace : <span className="text-bois font-medium capitalize">{formData.espace}</span></li>
          <li>👤 <span className="text-bois font-medium">{formData.civilite} {formData.prenom} {formData.nom}</span></li>
          <li>📱 <span className="text-bois font-medium">{formData.indicatif} {formData.telephone}</span></li>
          {formData.email && <li>✉️ <span className="text-bois font-medium">{formData.email}</span></li>}
          {formData.note && <li>📝 <span className="text-bois font-medium">{formData.note}</span></li>}
        </ul>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="btn-primary w-full text-center py-4 text-base"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-blanc/30 border-t-blanc rounded-full animate-spin" />
            Confirmation en cours...
          </span>
        ) : (
          'Confirmer la réservation'
        )}
      </button>

      <p className="text-xs text-texte-clair text-center mt-3 leading-relaxed">
        Vos données sont utilisées uniquement pour confirmer votre réservation et ne sont pas
        conservées. Conformément au RGPD.
      </p>

      <button
        onClick={() => setStep(3)}
        className="mt-6 font-corps text-sm text-texte-clair hover:text-brique transition-colors block mx-auto"
      >
        ← Retour
      </button>
    </motion.div>
  )
}

export default function Reservation() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    date: null,
    personnes: null,
    heure: null,
    civilite: 'M.',
    prenom: '',
    nom: '',
    telephone: '',
    indicatif: '+33',
    email: '',
    espace: 'indifferent',
    note: '',
  })
  const [loading, setLoading] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  const handleSubmit = async () => {
    if (!formData.prenom || !formData.nom || !formData.telephone) {
      toast.error('Prénom, nom et téléphone requis')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formData }),
      })

      if (res.ok) {
        setConfirmed(true)
      } else {
        toast.error("Erreur lors de l'envoi. Réessayez.")
      }
    } catch {
      toast.error('Erreur de connexion.')
    } finally {
      setLoading(false)
    }
  }

  const dateFormatee = formData.date
    ? format(new Date(formData.date + 'T12:00:00'), 'EEEE d MMMM yyyy', { locale: fr })
    : ''

  return (
    <>
      <SEO
        title="Réservation — La Vieille Pie Paris 18ème"
        description="Réservez votre table à La Vieille Pie, bistrot au 24 rue Pajol Paris 18ème. Réservation en ligne simple et rapide, confirmation par SMS."
        url="https://lavieillepie.fr/reservation"
      />

      {/* Hero */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: '40vh', minHeight: '260px' }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85&fit=crop"
          alt="Réservation La Vieille Pie"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { e.target.src = FALLBACK_IMG }}
        />
        <div className="absolute inset-0 bg-bois/65" />
        <div className="relative z-10 text-center">
          <nav className="text-blanc/50 text-sm mb-4 font-corps">
            <Link to="/" className="hover:text-blanc transition-colors">Accueil</Link>
            <span className="mx-2">·</span>
            <span className="text-blanc">Réservation</span>
          </nav>
          <h1 className="font-titre text-5xl md:text-7xl text-blanc font-light">Réservation</h1>
          <p className="font-corps text-blanc/70 mt-3 tracking-wider text-sm">
            24 rue Pajol · Paris 18ème
          </p>
        </div>
      </section>

      {/* Formulaire */}
      <section className="bg-blanc py-12 md:py-16 px-4">
        <div className="max-w-2xl mx-auto">
          {confirmed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 px-6"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-green-600 text-3xl font-bold">✓</span>
              </div>
              <h2 className="font-titre text-4xl text-brique mb-3">Réservation confirmée !</h2>
              <p className="font-corps text-texte-moyen mb-2">
                Un SMS de confirmation vous a été envoyé.
              </p>
              <p className="font-corps text-sm text-texte-clair mb-8">
                {formData.civilite} {formData.prenom} {formData.nom} · {dateFormatee} ·{' '}
                {formData.personnes} personne{formData.personnes > 1 ? 's' : ''} · {formData.heure}
              </p>
              <Link to="/" className="btn-outline-dark inline-block">
                Retour à l'accueil
              </Link>
            </motion.div>
          ) : (
            <>
              <ProgressBar step={step} />
              <StepLabel step={step} />

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <Step1 formData={formData} setFormData={setFormData} setStep={setStep} />
                )}
                {step === 2 && (
                  <Step2 formData={formData} setFormData={setFormData} setStep={setStep} />
                )}
                {step === 3 && (
                  <Step3 formData={formData} setFormData={setFormData} setStep={setStep} />
                )}
                {step === 4 && (
                  <Step4
                    formData={formData}
                    setFormData={setFormData}
                    setStep={setStep}
                    handleSubmit={handleSubmit}
                    loading={loading}
                  />
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </section>
    </>
  )
}

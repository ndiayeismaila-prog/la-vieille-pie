import { Link } from 'react-router-dom'
import { HORAIRES_AFFICHAGE } from '../data/horaires'

export default function Footer() {
  return (
    <footer className="bg-bois text-creme/75">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-titre text-2xl text-creme mb-2">La Vieille Pie</h3>
            <p className="font-corps text-xs tracking-widest uppercase text-or mb-4">
              Bistrot · Coffee Shop · Bar
            </p>
            <p className="font-corps text-sm leading-relaxed">
              24 rue Pajol
              <br />
              75018 Paris
              <br />
              Métro Marx Dormoy
            </p>
          </div>

          <div>
            <h4 className="font-corps text-xs tracking-[0.2em] uppercase text-or mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Accueil', to: '/' },
                { label: 'Notre menu', to: '/menu' },
                { label: 'Galerie', to: '/galerie' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-corps text-sm text-creme/65 hover:text-creme transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-corps text-xs tracking-[0.2em] uppercase text-or mb-5">
              Horaires
            </h4>
            <ul className="space-y-2">
              {HORAIRES_AFFICHAGE.map((h, i) => (
                <li key={i} className="font-corps text-sm">
                  <span className="text-creme/65">{h.jours}</span>
                  <br />
                  <span className="text-creme font-medium">{h.heures}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-creme/10 pt-6 text-center">
          <p className="font-corps text-xs text-creme/30 tracking-wide">
            © 2026 La Vieille Pie · Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  )
}

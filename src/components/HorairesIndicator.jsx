import { useHoraires } from '../hooks/useHoraires'
import { motion } from 'framer-motion'

export default function HorairesIndicator({ dark = false }) {
  const status = useHoraires()
  if (!status) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2"
    >
      <span
        className={`w-2 h-2 rounded-full animate-pulse-dot ${
          status.open ? 'bg-green-400' : 'bg-red-400'
        }`}
      />
      <span
        className={`font-corps text-sm tracking-wide ${
          dark ? 'text-texte-moyen' : 'text-blanc/85'
        }`}
      >
        {status.text}
      </span>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function FloatingButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50"
    >
      <Link
        to="/reservation"
        className="btn-primary shadow-lg shadow-brique/25 text-xs px-6 py-3 block"
      >
        Réserver une table
      </Link>
    </motion.div>
  )
}

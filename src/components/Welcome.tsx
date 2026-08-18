import { motion } from 'framer-motion'
import { catalogImg } from '../lib/asset'

interface WelcomeProps {
  eyebrow: string
  lead: string
  cta: string
  heroAlt: string
  onStart: () => void
}

export function Welcome({ eyebrow, lead, cta, heroAlt, onStart }: WelcomeProps) {
  return (
    <div className="welcome">
      <div className="welcome__orb welcome__orb--a" aria-hidden />
      <div className="welcome__orb welcome__orb--b" aria-hidden />

      <motion.div
        className="welcome__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="brand">TANHO</h1>
        <p className="welcome__lead">{lead}</p>

        <motion.div
          className="welcome__hero-frame"
          initial={{ opacity: 0, scale: 0.92, rotateY: 18 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          <img src={catalogImg('kitchen-hero.jpg')} alt={heroAlt} />
        </motion.div>

        <button type="button" className="btn btn--primary" onClick={onStart}>
          {cta}
        </button>
        <div className="welcome__links">
          <a href="https://t.me/TANHO_MEBELL" target="_blank" rel="noreferrer">
            Telegram
          </a>
          <a
            href="https://www.instagram.com/tanho_mebel"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>
      </motion.div>
    </div>
  )
}

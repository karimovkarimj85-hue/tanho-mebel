import { motion } from 'framer-motion'
import { PhotoGallery } from './PhotoGallery'
import type { PortfolioItem } from '../data/quiz'

interface ResultCard {
  item: PortfolioItem
  title: string
  description: string
  price: string
  tags: string[]
}

interface ResultsProps {
  insight: string
  eyebrow: string
  title: string
  cta: string
  hint: string
  cards: ResultCard[]
  onContinue: () => void
}

export function Results({
  insight,
  eyebrow,
  title,
  cta,
  hint,
  cards,
  onContinue,
}: ResultsProps) {
  return (
    <div className="step">
      <header className="step__header">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="step__sub">{insight}</p>
      </header>

      <div className="results">
        {cards.map((card, index) => (
          <motion.article
            key={card.item.id}
            className="result"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.45 }}
          >
            <div className="result__card">
              <PhotoGallery
                images={card.item.images}
                alt={card.title}
                hint={hint}
              />
              <div className="result__body">
                <div className="result__price">{card.price}</div>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <div className="result__tags">
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <button type="button" className="btn btn--primary" onClick={onContinue}>
        {cta}
      </button>
    </div>
  )
}

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Card360 } from './Card360'

export interface DisplayOption<T extends string> {
  id: T
  title: string
  subtitle: string
  image: string
}

interface OptionGridProps<T extends string> {
  title: string
  subtitle: string
  options: DisplayOption<T>[]
  onSelect: (id: T) => void
  columns?: 2 | 3
  children?: ReactNode
}

export function OptionGrid<T extends string>({
  title,
  subtitle,
  options,
  onSelect,
  columns = 2,
  children,
}: OptionGridProps<T>) {
  return (
    <div className="step">
      <header className="step__header">
        <p className="eyebrow">TANHO MEBEL</p>
        <h1>{title}</h1>
        <p className="step__sub">{subtitle}</p>
      </header>

      <div className={`option-grid option-grid--${columns}`}>
        {options.map((option, index) => (
          <motion.button
            key={option.id}
            type="button"
            className="option"
            initial={{ opacity: 0, y: 24, rotateY: -18 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelect(option.id)}
          >
            <Card360 intensity={14}>
              <div className="option__media">
                <img src={option.image} alt="" loading="lazy" />
              </div>
              <div className="option__body">
                <strong>{option.title}</strong>
                <span>{option.subtitle}</span>
              </div>
            </Card360>
          </motion.button>
        ))}
      </div>
      {children}
    </div>
  )
}

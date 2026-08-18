import { motion } from 'framer-motion'

interface AnalyzingProps {
  title: string
  subtitle: string
  lines: readonly string[]
}

export function Analyzing({ title, subtitle, lines }: AnalyzingProps) {
  return (
    <div className="analyzing">
      <motion.div
        className="analyzing__ring"
        animate={{ rotateY: 360, rotateX: 12 }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
      >
        <div className="analyzing__core" />
      </motion.div>

      <h1>{title}</h1>
      <p className="step__sub">{subtitle}</p>

      <ul className="analyzing__list">
        {lines.map((line, i) => (
          <motion.li
            key={line}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.45 }}
          >
            {line}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

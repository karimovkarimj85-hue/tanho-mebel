interface SuccessProps {
  title: string
  subtitle: string
  again: string
  onRestart: () => void
}

export function Success({ title, subtitle, again, onRestart }: SuccessProps) {
  return (
    <div className="success">
      <div className="success__mark" aria-hidden>
        ✓
      </div>
      <h1>{title}</h1>
      <p className="step__sub">{subtitle}</p>
      <button type="button" className="btn btn--ghost" onClick={onRestart}>
        {again}
      </button>
    </div>
  )
}

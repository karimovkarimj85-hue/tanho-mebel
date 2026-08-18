interface ProgressProps {
  step: number
  total: number
  label: string
}

export function Progress({ step, total, label }: ProgressProps) {
  const pct = Math.min(100, Math.round((step / total) * 100))

  return (
    <div className="progress" aria-label={`${label} ${step} / ${total}`}>
      <div className="progress__meta">
        <span>
          {label} {Math.min(step, total)} / {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="progress__track">
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

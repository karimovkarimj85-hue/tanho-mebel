import { useState, type FormEvent } from 'react'
import { OptionGrid } from './OptionGrid'
import type { BudgetId, QuizOption } from '../data/quiz'
import { budgetFromAmount, parseAmount } from '../lib/budget'

interface BudgetStepProps {
  title: string
  subtitle: string
  options: Array<QuizOption<BudgetId> & { title: string; subtitle: string }>
  customLabel: string
  customPlaceholder: string
  currency: string
  continueLabel: string
  errorLabel: string
  customValue: string
  onCustomChange: (value: string) => void
  onSelectPreset: (id: BudgetId) => void
  onSubmitCustom: (id: BudgetId, raw: string) => void
}

export function BudgetStep({
  title,
  subtitle,
  options,
  customLabel,
  customPlaceholder,
  currency,
  continueLabel,
  errorLabel,
  customValue,
  onCustomChange,
  onSelectPreset,
  onSubmitCustom,
}: BudgetStepProps) {
  const [error, setError] = useState<string | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const amount = parseAmount(customValue)
    if (!amount) {
      setError(errorLabel)
      return
    }
    setError(null)
    onSubmitCustom(budgetFromAmount(amount), customValue.trim())
  }

  return (
    <OptionGrid
      title={title}
      subtitle={subtitle}
      options={options}
      onSelect={onSelectPreset}
    >
      <form className="budget-custom" onSubmit={submit}>
        <label>
          {customLabel}
          <span className="budget-custom__row">
            <input
              value={customValue}
              onChange={(e) => {
                onCustomChange(e.target.value)
                setError(null)
              }}
              placeholder={customPlaceholder}
              inputMode="numeric"
            />
            <em>{currency}</em>
          </span>
        </label>
        {error && <p className="contact__error">{error}</p>}
        <button type="submit" className="btn btn--ghost">
          {continueLabel}
        </button>
      </form>
    </OptionGrid>
  )
}

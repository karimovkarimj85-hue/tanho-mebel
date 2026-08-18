import { useState, type FormEvent } from 'react'

interface ContactProps {
  name: string
  phone: string
  comment: string
  submitting: boolean
  error: string | null
  copy: {
    eyebrow: string
    title: string
    subtitle: string
    name: string
    namePh: string
    phone: string
    phonePh: string
    comment: string
    commentPh: string
    error: string
    sending: string
    submit: string
  }
  onChange: (field: 'name' | 'phone' | 'comment', value: string) => void
  onSubmit: () => void
}

export function Contact({
  name,
  phone,
  comment,
  submitting,
  error,
  copy,
  onChange,
  onSubmit,
}: ContactProps) {
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || phone.trim().length < 8) {
      setLocalError(copy.error)
      return
    }
    setLocalError(null)
    onSubmit()
  }

  return (
    <div className="step">
      <header className="step__header">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="step__sub">{copy.subtitle}</p>
      </header>

      <form className="contact" onSubmit={handleSubmit}>
        <label>
          {copy.name}
          <input
            value={name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder={copy.namePh}
            autoComplete="name"
          />
        </label>
        <label>
          {copy.phone}
          <input
            value={phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder={copy.phonePh}
            inputMode="tel"
            autoComplete="tel"
          />
        </label>
        <label>
          {copy.comment}
          <textarea
            value={comment}
            onChange={(e) => onChange('comment', e.target.value)}
            placeholder={copy.commentPh}
            rows={3}
          />
        </label>

        {(localError || error) && (
          <p className="contact__error">{localError || error}</p>
        )}

        <button
          type="submit"
          className="btn btn--primary"
          disabled={submitting}
        >
          {submitting ? copy.sending : copy.submit}
        </button>
      </form>
    </div>
  )
}

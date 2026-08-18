import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import WebApp from '@twa-dev/sdk'
import { Progress } from './components/Progress'
import { Welcome } from './components/Welcome'
import { OptionGrid } from './components/OptionGrid'
import { BudgetStep } from './components/BudgetStep'
import { Analyzing } from './components/Analyzing'
import { Results } from './components/Results'
import { Contact } from './components/Contact'
import { Success } from './components/Success'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import {
  budgetOptions,
  emptyAnswers,
  furnitureOptions,
  materialOptions,
  type BudgetId,
  type FurnitureId,
  type MaterialId,
  type PortfolioItem,
  type QuizAnswers,
} from './data/quiz'
import { recommendItems } from './lib/recommend'
import { interpolate, useI18n } from './i18n/LanguageContext'

type Step =
  | 'welcome'
  | 'furniture'
  | 'budget'
  | 'material'
  | 'analyzing'
  | 'results'
  | 'contact'
  | 'success'

const QUIZ_STEPS = 3

const stepVariants = {
  enter: { opacity: 0, rotateY: 28, x: 40 },
  center: { opacity: 1, rotateY: 0, x: 0 },
  exit: { opacity: 0, rotateY: -28, x: -40 },
}

function progressFor(step: Step): number {
  switch (step) {
    case 'welcome':
      return 0
    case 'furniture':
      return 1
    case 'budget':
      return 2
    case 'material':
    case 'analyzing':
    case 'results':
    case 'contact':
    case 'success':
      return 3
    default:
      return 0
  }
}

export default function App() {
  const { lang, t } = useI18n()
  const [step, setStep] = useState<Step>('welcome')
  const [answers, setAnswers] = useState<QuizAnswers>(emptyAnswers)
  const [items, setItems] = useState<PortfolioItem[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      WebApp.ready()
      WebApp.expand()
      WebApp.setHeaderColor('#1f2a24')
      WebApp.setBackgroundColor('#e8ebe4')
    } catch {
      // browser outside Telegram
    }
  }, [])

  useEffect(() => {
    if (step !== 'analyzing') return
    if (!answers.furniture || !answers.budget || !answers.material) return

    const recommended = recommendItems(
      answers.furniture,
      answers.budget,
      answers.material,
    )
    setItems(recommended)

    const timer = window.setTimeout(() => setStep('results'), 2600)
    return () => window.clearTimeout(timer)
  }, [step, answers.furniture, answers.budget, answers.material])

  const furnitureLabel = answers.furniture
    ? t.furniture[answers.furniture].title
    : ''
  const materialLabel = answers.material
    ? t.material[answers.material].title
    : ''
  const budgetLabel = answers.customBudget.trim()
    ? `${answers.customBudget} ${t.budget.currency}`
    : answers.budget
      ? t.budget[answers.budget].title
      : ''

  const insight = useMemo(() => {
    if (!furnitureLabel || !budgetLabel || !materialLabel) return ''
    return interpolate(t.results.insight, {
      furniture: furnitureLabel,
      budget: budgetLabel,
      material: materialLabel,
    })
  }, [t, furnitureLabel, budgetLabel, materialLabel])

  const localizedFurniture = furnitureOptions.map((option) => ({
    ...option,
    title: t.furniture[option.id].title,
    subtitle: t.furniture[option.id].subtitle,
  }))

  const localizedBudget = budgetOptions.map((option) => ({
    ...option,
    title: t.budget[option.id].title,
    subtitle: t.budget[option.id].subtitle,
  }))

  const localizedMaterial = materialOptions.map((option) => ({
    ...option,
    title: t.material[option.id].title,
    subtitle: t.material[option.id].subtitle,
  }))

  const resultCards = items.map((item) => {
    const copy = t.portfolio[item.id as keyof typeof t.portfolio]
    return {
      item,
      title: copy.title,
      description: copy.description,
      price: copy.price,
      tags: copy.tags.split(', '),
    }
  })

  const patch = (partial: Partial<QuizAnswers>) =>
    setAnswers((prev) => ({ ...prev, ...partial }))

  const goMaterial = (budget: BudgetId, customBudget = '') => {
    patch({ budget, customBudget })
    setStep('material')
  }

  const submitLead = async () => {
    setSubmitting(true)
    setError(null)

    const tgUser = WebApp.initDataUnsafe?.user
    const payload = {
      ...answers,
      lang,
      furnitureLabel,
      budgetLabel,
      materialLabel,
      recommendations: resultCards.map((card) => ({
        id: card.item.id,
        title: card.title,
        priceFrom: card.price,
      })),
      telegram: tgUser
        ? {
            id: tgUser.id,
            username: tgUser.username,
            firstName: tgUser.first_name,
            lastName: tgUser.last_name,
          }
        : null,
    }

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || t.contact.sendFail)
      }
      setStep('success')
      try {
        WebApp.HapticFeedback.notificationOccurred('success')
      } catch {
        // ignore
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t.contact.sendError)
    } finally {
      setSubmitting(false)
    }
  }

  const restart = () => {
    setAnswers(emptyAnswers)
    setItems([])
    setError(null)
    setStep('welcome')
  }

  const showProgress = step !== 'welcome' && step !== 'success'

  return (
    <div className="app">
      <div className="app__grain" aria-hidden />
      <div className="app__bar">
        {showProgress ? (
          <Progress
            step={progressFor(step)}
            total={QUIZ_STEPS}
            label={t.progress.step}
          />
        ) : (
          <span />
        )}
        <LanguageSwitcher />
      </div>

      <main className="app__main">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="stage"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {step === 'welcome' && (
              <Welcome
                eyebrow={t.welcome.eyebrow}
                lead={t.welcome.lead}
                cta={t.welcome.cta}
                heroAlt={t.welcome.heroAlt}
                onStart={() => setStep('furniture')}
              />
            )}

            {step === 'furniture' && (
              <OptionGrid
                title={t.furniture.title}
                subtitle={t.furniture.subtitle}
                options={localizedFurniture}
                onSelect={(id: FurnitureId) => {
                  patch({ furniture: id })
                  setStep('budget')
                }}
              />
            )}

            {step === 'budget' && (
              <BudgetStep
                title={t.budget.title}
                subtitle={t.budget.subtitle}
                options={localizedBudget}
                customLabel={t.budget.customLabel}
                customPlaceholder={t.budget.customPlaceholder}
                currency={t.budget.currency}
                continueLabel={t.budget.continue}
                errorLabel={t.budget.error}
                customValue={answers.customBudget}
                onCustomChange={(value) => patch({ customBudget: value })}
                onSelectPreset={(id) => goMaterial(id)}
                onSubmitCustom={(id, raw) => goMaterial(id, raw)}
              />
            )}

            {step === 'material' && (
              <OptionGrid
                title={t.material.title}
                subtitle={t.material.subtitle}
                options={localizedMaterial}
                onSelect={(id: MaterialId) => {
                  patch({ material: id })
                  setStep('analyzing')
                }}
              />
            )}

            {step === 'analyzing' && (
              <Analyzing
                title={t.analyzing.title}
                subtitle={t.analyzing.subtitle}
                lines={t.analyzing.lines}
              />
            )}

            {step === 'results' && answers.furniture && (
              <Results
                insight={insight}
                eyebrow={t.results.eyebrow}
                title={t.results.title}
                cta={t.results.cta}
                hint={t.results.swipe}
                cards={resultCards}
                onContinue={() => setStep('contact')}
              />
            )}

            {step === 'contact' && (
              <Contact
                name={answers.name}
                phone={answers.phone}
                comment={answers.comment}
                submitting={submitting}
                error={error}
                copy={t.contact}
                onChange={(field, value) => patch({ [field]: value })}
                onSubmit={submitLead}
              />
            )}

            {step === 'success' && (
              <Success
                title={t.success.title}
                subtitle={t.success.subtitle}
                again={t.success.again}
                onRestart={restart}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

import type { BudgetId } from '../data/quiz'

export function parseAmount(raw: string): number | null {
  const digits = raw.replace(/[^\d]/g, '')
  if (!digits) return null
  const value = Number(digits)
  return Number.isFinite(value) && value > 0 ? value : null
}

export function budgetFromAmount(amount: number): BudgetId {
  if (amount < 10_000_000) return 'economy'
  if (amount < 25_000_000) return 'comfort'
  if (amount < 60_000_000) return 'premium'
  return 'custom'
}

export function formatAmount(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

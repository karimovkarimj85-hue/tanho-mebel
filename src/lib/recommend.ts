import {
  portfolio,
  type BudgetId,
  type FurnitureId,
  type MaterialId,
  type PortfolioItem,
} from '../data/quiz'

export function recommendItems(
  furniture: FurnitureId,
  budget: BudgetId,
  material: MaterialId,
  limit = 3,
): PortfolioItem[] {
  const scored = portfolio
    .map((item) => {
      let score = 0
      if (item.furniture.includes(furniture)) score += 5
      if (item.budgets.includes(budget)) score += 3
      if (item.materials.includes(material)) score += 3
      if (item.furniture.includes(furniture) && item.materials.includes(material))
        score += 2
      return { item, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)

  const picked = scored.slice(0, limit).map((entry) => entry.item)

  if (picked.length >= limit) return picked

  const fallback = portfolio
    .filter((item) => item.furniture.includes(furniture))
    .filter((item) => !picked.some((p) => p.id === item.id))

  return [...picked, ...fallback].slice(0, limit)
}

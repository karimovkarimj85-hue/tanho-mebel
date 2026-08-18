import { catalogImg } from '../lib/asset'

export type FurnitureId =
  | 'kitchen'
  | 'wardrobe'
  | 'hallway'
  | 'living'
  | 'kids'
  | 'shelf'

export type BudgetId = 'economy' | 'comfort' | 'premium' | 'custom'
export type MaterialId = 'oak' | 'walnut' | 'glass' | 'mdf' | 'soft' | 'metal'

export interface QuizOption<T extends string> {
  id: T
  image: string
}

export const furnitureOptions: QuizOption<FurnitureId>[] = [
  { id: 'kitchen', image: catalogImg('kitchen-hero.jpg') },
  { id: 'wardrobe', image: catalogImg('wardrobe-walk.jpg') },
  { id: 'hallway', image: catalogImg('hallway-console.jpg') },
  { id: 'living', image: catalogImg('living-tv.jpg') },
  { id: 'kids', image: catalogImg('kids-room.jpg') },
  { id: 'shelf', image: catalogImg('shelf-wood.jpg') },
]

export const budgetOptions: QuizOption<BudgetId>[] = [
  { id: 'economy', image: catalogImg('kitchen-white.jpg') },
  { id: 'comfort', image: catalogImg('kitchen-classic.jpg') },
  { id: 'premium', image: catalogImg('kitchen-dark.jpg') },
  { id: 'custom', image: catalogImg('wardrobe-open.jpg') },
]

export const materialOptions: QuizOption<MaterialId>[] = [
  { id: 'oak', image: catalogImg('mat-oak.jpg') },
  { id: 'walnut', image: catalogImg('budget-prem.jpg') },
  { id: 'glass', image: catalogImg('mat-glass.jpg') },
  { id: 'mdf', image: catalogImg('mat-mdf.jpg') },
  { id: 'soft', image: catalogImg('mat-soft.jpg') },
  { id: 'metal', image: catalogImg('kitchen-dark.jpg') },
]

export interface PortfolioItem {
  id: string
  furniture: FurnitureId[]
  budgets: BudgetId[]
  materials: MaterialId[]
  images: string[]
}

export const portfolio: PortfolioItem[] = [
  {
    id: 'kitchen-modern-wood',
    furniture: ['kitchen'],
    budgets: ['comfort', 'premium'],
    materials: ['oak', 'mdf', 'metal'],
    images: [catalogImg('kitchen-wood.jpg'), catalogImg('kitchen-island.jpg')],
  },
  {
    id: 'kitchen-dark-line',
    furniture: ['kitchen'],
    budgets: ['premium', 'custom'],
    materials: ['mdf', 'metal', 'oak'],
    images: [catalogImg('kitchen-dark.jpg'), catalogImg('kitchen-hero.jpg')],
  },
  {
    id: 'kitchen-gloss-beige',
    furniture: ['kitchen'],
    budgets: ['economy', 'comfort'],
    materials: ['mdf'],
    images: [catalogImg('kitchen-beige.jpg'), catalogImg('kitchen-white.jpg')],
  },
  {
    id: 'kitchen-classic-gold',
    furniture: ['kitchen'],
    budgets: ['premium', 'custom'],
    materials: ['walnut', 'mdf', 'oak'],
    images: [catalogImg('kitchen-classic.jpg'), catalogImg('kitchen-hero.jpg')],
  },
  {
    id: 'kitchen-classic-white',
    furniture: ['kitchen'],
    budgets: ['comfort', 'premium', 'custom'],
    materials: ['walnut', 'mdf', 'oak'],
    images: [catalogImg('kitchen-white.jpg'), catalogImg('kitchen-classic.jpg')],
  },
  {
    id: 'kitchen-led-grey',
    furniture: ['kitchen'],
    budgets: ['premium', 'custom'],
    materials: ['mdf', 'metal', 'glass'],
    images: [catalogImg('kitchen-dark.jpg'), catalogImg('budget-prem.jpg')],
  },
  {
    id: 'wardrobe-glass-gold',
    furniture: ['wardrobe'],
    budgets: ['premium', 'custom'],
    materials: ['glass', 'mdf', 'metal'],
    images: [catalogImg('mat-glass.jpg'), catalogImg('wardrobe-open.jpg')],
  },
  {
    id: 'wardrobe-white-build',
    furniture: ['wardrobe'],
    budgets: ['economy', 'comfort'],
    materials: ['mdf', 'oak'],
    images: [
      catalogImg('wardrobe-walk.jpg'),
      catalogImg('hallway-entry.jpg'),
      catalogImg('wardrobe-built.jpg'),
    ],
  },
  {
    id: 'wardrobe-led-open',
    furniture: ['wardrobe'],
    budgets: ['comfort', 'premium'],
    materials: ['oak', 'mdf', 'metal'],
    images: [catalogImg('wardrobe-open.jpg'), catalogImg('wardrobe-walk.jpg')],
  },
  {
    id: 'hallway-soft-wall',
    furniture: ['hallway'],
    budgets: ['comfort', 'premium'],
    materials: ['soft', 'mdf', 'oak'],
    images: [catalogImg('hallway-console.jpg'), catalogImg('hallway-entry.jpg')],
  },
  {
    id: 'hallway-mirrors',
    furniture: ['hallway'],
    budgets: ['premium', 'custom'],
    materials: ['oak', 'glass', 'mdf'],
    images: [catalogImg('hallway-mirrors.jpg'), catalogImg('mat-metal.jpg')],
  },
  {
    id: 'living-tv-oak',
    furniture: ['living'],
    budgets: ['economy', 'comfort'],
    materials: ['oak', 'mdf'],
    images: [catalogImg('living-tv.jpg'), catalogImg('living-scandi.jpg')],
  },
  {
    id: 'living-tv-led',
    furniture: ['living'],
    budgets: ['comfort', 'premium'],
    materials: ['mdf', 'metal', 'oak'],
    images: [catalogImg('living-beige.jpg'), catalogImg('mat-glass.jpg')],
  },
  {
    id: 'kids-green-desk',
    furniture: ['kids', 'wardrobe'],
    budgets: ['comfort', 'premium'],
    materials: ['mdf', 'oak'],
    images: [catalogImg('kids-room.jpg'), catalogImg('kids-bunk.jpg')],
  },
  {
    id: 'shelf-led-wood',
    furniture: ['shelf', 'living'],
    budgets: ['comfort', 'premium'],
    materials: ['oak', 'metal', 'glass'],
    images: [catalogImg('shelf-wood.jpg'), catalogImg('shelf-styled.jpg')],
  },
]

export interface QuizAnswers {
  furniture: FurnitureId | null
  budget: BudgetId | null
  customBudget: string
  material: MaterialId | null
  name: string
  phone: string
  comment: string
}

export const emptyAnswers: QuizAnswers = {
  furniture: null,
  budget: null,
  customBudget: '',
  name: '',
  phone: '',
  comment: '',
  material: null,
}
